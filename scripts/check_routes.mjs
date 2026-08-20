import { chromium } from 'playwright';

const expectedRoutes = [
  ['/home', null],
  ['/explore', 'Professional experience'],
  ['/explore/side-projects', 'Side projects'],
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
const results = [];

for (const [path, heading] of expectedRoutes) {
  await page.goto(`http://127.0.0.1:4173${path}`, { waitUntil: 'networkidle' });
  if (heading) await page.getByRole('heading', { level: 1, name: heading }).waitFor();
  results.push({ path, pathname: new URL(page.url()).pathname, heading });
}

await page.goto('http://127.0.0.1:4173/explore', { waitUntil: 'networkidle' });
const timelineEntries = await page.locator('.explore-timeline li').count();
const sideProjectsHref = await page.locator('.explore-side-projects').getAttribute('href');
if (timelineEntries !== 7 || sideProjectsHref !== '/explore/side-projects') {
  throw new Error(`Explore content failed: ${JSON.stringify({ timelineEntries, sideProjectsHref })}`);
}

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.waitForURL('**/home');
const rootRedirect = new URL(page.url()).pathname;
const homeOverflow = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  scrollHeight: document.documentElement.scrollHeight,
  clientHeight: document.documentElement.clientHeight,
}));
if (homeOverflow.scrollWidth !== homeOverflow.clientWidth || homeOverflow.scrollHeight !== homeOverflow.clientHeight) {
  throw new Error(`Home route should not scroll: ${JSON.stringify(homeOverflow)}`);
}

await page.getByRole('link', { name: 'Explore portfolio' }).click();
await page.waitForURL('**/explore');
const exploreButtonDestination = new URL(page.url()).pathname;

await browser.close();

console.log(JSON.stringify({ results, timelineEntries, sideProjectsHref, rootRedirect, homeOverflow, exploreButtonDestination }, null, 2));
