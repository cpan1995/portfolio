import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const label = process.argv[2] ?? 'after';
const outputDirectory = new URL('../qa/', import.meta.url);
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
  isMobile: true,
  hasTouch: true,
});

const consoleErrors = [];
const pageErrors = [];
page.on('console', (message) => {
  if (message.type() === 'error') consoleErrors.push(message.text());
});
page.on('pageerror', (error) => pageErrors.push(error.message));

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const initialRoleText = await page.locator('.role-cycler__line').textContent();
const initialExploreState = await page.locator('.explore-button').evaluate((button) => ({
  opacity: getComputedStyle(button).opacity,
  pointerEvents: getComputedStyle(button).pointerEvents,
}));
await page.waitForFunction(
  () => document.querySelector('.role-cycler__line')?.textContent?.includes('AI Software Engineer'),
  undefined,
  { timeout: 10000 },
);
const finalRoleText = await page.locator('.role-cycler__line').textContent();
await page.waitForFunction(
  () => getComputedStyle(document.querySelector('.explore-button')).opacity === '1',
  undefined,
  { timeout: 6000 },
);
const finalExploreState = await page.locator('.explore-button').evaluate((button) => ({
  opacity: getComputedStyle(button).opacity,
  pointerEvents: getComputedStyle(button).pointerEvents,
}));
await page.screenshot({
  path: new URL(`mobile-${label}-390x844.png`, outputDirectory).pathname,
  fullPage: false,
});

const report = await page.evaluate(() => {
  const hero = document.querySelector('.space-hero');
  const bounds = hero.getBoundingClientRect();
  return {
    hero: { width: bounds.width, height: bounds.height },
    imageLayers: hero.querySelectorAll('.hero-layer img').length,
    legacyTextOverlays: hero.querySelectorAll('.hero-headline, .hero-technical-label').length,
    roleCyclers: hero.querySelectorAll('.role-cycler').length,
    experienceDetails: [...hero.querySelectorAll('.experience-details li')].map((item) => item.textContent.trim()),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
    clientHeight: document.documentElement.clientHeight,
  };
});

if (report.experienceDetails.length !== 3) {
  throw new Error(`Expected three experience details, got ${JSON.stringify(report.experienceDetails)}`);
}

await page.waitForTimeout(600);
const stableRoleText = await page.locator('.role-cycler__line').textContent();
if (finalRoleText !== stableRoleText || !finalRoleText?.includes('AI Software Engineer')) {
  throw new Error(`Role cycler did not settle on the final title: ${finalRoleText} -> ${stableRoleText}`);
}
if (initialExploreState.opacity !== '0' || finalExploreState.opacity !== '1') {
  throw new Error(`Explore reveal state is incorrect: ${JSON.stringify({ initialExploreState, finalExploreState })}`);
}

await browser.close();
console.log(JSON.stringify({
  report,
  roleAnimation: { initialRoleText, finalRoleText, stableRoleText },
  exploreReveal: { initialExploreState, finalExploreState },
  consoleErrors,
  pageErrors,
}, null, 2));
if (consoleErrors.length || pageErrors.length) process.exitCode = 1;
