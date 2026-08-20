import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const outputDirectory = new URL('../qa/', import.meta.url);
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1536, height: 864 } });
const errors = [];

page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});
page.on('pageerror', (error) => errors.push(error.message));

await page.goto('http://127.0.0.1:4173/home', { waitUntil: 'networkidle' });
await page.waitForFunction(
  () => getComputedStyle(document.querySelector('.explore-button')).opacity === '1',
  undefined,
  { timeout: 12000 },
);

const backgroundBefore = await page.locator('.hero-layer--background').evaluate(
  (element) => getComputedStyle(element).transform,
);

await page.getByRole('link', { name: 'Explore portfolio' }).click();
await page.waitForTimeout(430);

const midpoint = await page.evaluate(() => ({
  pathname: window.location.pathname,
  departing: document.querySelector('.space-hero')?.classList.contains('is-departing'),
  foregroundOpacity: getComputedStyle(document.querySelector('.hero-layer--foreground')).opacity,
  backgroundTransform: getComputedStyle(document.querySelector('.hero-layer--background')).transform,
}));

if (midpoint.pathname !== '/home' || !midpoint.departing || Number(midpoint.foregroundOpacity) >= 1) {
  throw new Error(`Hyperspace midpoint failed: ${JSON.stringify(midpoint)}`);
}
if (midpoint.backgroundTransform !== backgroundBefore) {
  throw new Error(`Background moved during transition: ${backgroundBefore} -> ${midpoint.backgroundTransform}`);
}

await page.screenshot({ path: new URL('hyperspace-midpoint-1536x864.png', outputDirectory).pathname });
await page.waitForURL('**/explore', { timeout: 3000 });
const destination = new URL(page.url()).pathname;
const exploreBackground = await page.locator('.route-space-background img').evaluate((image) => ({
  complete: image.complete,
  naturalWidth: image.naturalWidth,
  naturalHeight: image.naturalHeight,
}));
await page.screenshot({ path: new URL('explore-earth-moon-1536x864.png', outputDirectory).pathname });

await browser.close();
console.log(JSON.stringify({ backgroundBefore, midpoint, destination, exploreBackground, errors }, null, 2));
if (errors.length) process.exitCode = 1;
