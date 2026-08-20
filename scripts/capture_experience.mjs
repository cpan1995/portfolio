import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const outputDirectory = new URL('../qa/', import.meta.url);
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });
const errors = [];

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('http://127.0.0.1:4173/explore', { waitUntil: 'networkidle' });
  const entries = await page.locator('.explore-timeline li').count();
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  if (entries !== 7 || overflow.scrollWidth !== overflow.clientWidth) {
    throw new Error(`Experience layout failed at ${viewport.width}px: ${JSON.stringify({ entries, overflow })}`);
  }

  await page.screenshot({
    path: new URL(`experience-${viewport.width}x${viewport.height}.png`, outputDirectory).pathname,
    fullPage: true,
  });
  await page.close();
}

await browser.close();
console.log(JSON.stringify({ timelineEntries: 7, errors }, null, 2));
if (errors.length) process.exitCode = 1;
