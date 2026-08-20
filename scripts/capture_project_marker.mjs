import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const outputDirectory = new URL('../qa/', import.meta.url);
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];

page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});
page.on('pageerror', (error) => errors.push(error.message));

await page.goto('http://127.0.0.1:4173/explore', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(680);
await page.screenshot({ path: new URL('project-marker-target-1440x900.png', outputDirectory).pathname });

await page.waitForTimeout(390);
await page.screenshot({ path: new URL('project-marker-line-1440x900.png', outputDirectory).pathname });

await page.waitForTimeout(650);
await page.screenshot({ path: new URL('project-marker-complete-1440x900.png', outputDirectory).pathname });

const result = await page.locator('.side-project-marker').evaluate((marker) => {
  const card = marker.querySelector('.side-project-marker__card');
  const logo = marker.querySelector('img');
  return {
    cardOpacity: card ? getComputedStyle(card).opacity : null,
    logoLoaded: logo instanceof HTMLImageElement && logo.complete && logo.naturalWidth > 0,
  };
});

await page.locator('.side-project-marker').click();
await page.getByRole('dialog', { name: 'EstatesCheck project details' }).waitFor();
await page.waitForTimeout(620);
await page.screenshot({ path: new URL('project-modal-top-1440x900.png', outputDirectory).pathname });

await page.locator('.project-modal__ai-gallery').evaluate((element) => element.scrollIntoView({ block: 'center' }));
await page.waitForFunction(() => (
  [...document.querySelectorAll('.project-modal__ai-gallery img')]
    .every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)
));
await page.waitForTimeout(120);
await page.screenshot({ path: new URL('project-modal-leasing-ai-1440x900.png', outputDirectory).pathname });

await page.locator('.project-modal__media').evaluate((element) => element.scrollIntoView({ block: 'start' }));
await page.waitForTimeout(250);
await page.screenshot({ path: new URL('project-modal-videos-1440x900.png', outputDirectory).pathname });

await page.waitForFunction(() => (
  [...document.querySelectorAll('video')].every((video) => video.readyState >= 1)
));

const modalResult = await page.locator('.project-modal').evaluate((modal) => {
  const videos = [...modal.querySelectorAll('video')];
  return {
    featureCards: modal.querySelectorAll('.project-modal__feature-grid > article').length,
    aiScreenshots: modal.querySelectorAll('.project-modal__ai-gallery img').length,
    aiImagesLoaded: [...modal.querySelectorAll('.project-modal__ai-gallery img')]
      .every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0),
    videos: videos.length,
    videoReadyStates: videos.map((video) => video.readyState),
    firstVideoPaused: videos[0]?.paused ?? true,
  };
});

await page.getByRole('button', { name: 'Close modal' }).click();
await page.locator('.crt-modal').waitFor({ state: 'detached', timeout: 2000 });

const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
mobilePage.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});
mobilePage.on('pageerror', (error) => errors.push(error.message));
await mobilePage.goto('http://127.0.0.1:4173/explore', { waitUntil: 'networkidle' });
await mobilePage.waitForTimeout(1700);
await mobilePage.locator('.side-project-marker').click();
await mobilePage.getByRole('dialog', { name: 'EstatesCheck project details' }).waitFor();
await mobilePage.waitForTimeout(620);
await mobilePage.screenshot({ path: new URL('project-modal-top-390x844.png', outputDirectory).pathname });
const mobileOverflow = await mobilePage.evaluate(() => ({
  clientWidth: document.documentElement.clientWidth,
  scrollWidth: document.documentElement.scrollWidth,
}));
const mobileLayout = await mobilePage.evaluate(() => {
  const selectors = [
    '.crt-modal',
    '.crt-modal__set',
    '.crt-modal__screen',
    '.crt-modal__content',
    '.project-modal',
    '.project-modal__header',
    '.project-modal__stack',
    '.project-modal__flow',
  ];
  return Object.fromEntries(selectors.map((selector) => {
    const element = document.querySelector(selector);
    const bounds = element?.getBoundingClientRect();
    return [selector, element && bounds ? {
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
      left: Math.round(bounds.left),
      right: Math.round(bounds.right),
      width: Math.round(bounds.width),
    } : null];
  }));
});

await browser.close();
console.log(JSON.stringify({ ...result, modalResult, mobileOverflow, mobileLayout, errors }, null, 2));
if (
  errors.length
  || result.cardOpacity !== '1'
  || !result.logoLoaded
  || modalResult.featureCards !== 4
  || modalResult.aiScreenshots !== 2
  || !modalResult.aiImagesLoaded
  || modalResult.videos !== 2
  || mobileOverflow.clientWidth !== mobileOverflow.scrollWidth
) process.exitCode = 1;
