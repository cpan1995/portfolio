import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const outputDirectory = new URL('../qa/', import.meta.url);
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });
const consoleErrors = [];
const pageErrors = [];

const page = await browser.newPage({
  viewport: { width: 1536, height: 864 },
  deviceScaleFactor: 1,
});

page.on('console', (message) => {
  if (message.type() === 'error') consoleErrors.push(message.text());
});
page.on('pageerror', (error) => pageErrors.push(error.message));

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForFunction(
  () => document.querySelector('.role-cycler__line')?.textContent?.includes('AI Software Engineer'),
  undefined,
  { timeout: 10000 },
);

const hero = page.locator('.space-hero');
await hero.waitFor({ state: 'visible' });
const heroBox = await hero.boundingBox();
if (!heroBox || Math.abs(heroBox.width - 1536) > 1 || Math.abs(heroBox.height - 864) > 1) {
  throw new Error(`Expected a 1536×864 hero, got ${JSON.stringify(heroBox)}`);
}

await hero.screenshot({ path: new URL('implementation-hero-1536x864.png', outputDirectory).pathname });

const initialForegroundTransform = await page.locator('.hero-layer--foreground').evaluate(
  (element) => getComputedStyle(element).transform,
);
await page.mouse.move(1400, 760);
await page.waitForTimeout(250);
const movedForegroundTransform = await page.locator('.hero-layer--foreground').evaluate(
  (element) => getComputedStyle(element).transform,
);
if (initialForegroundTransform === movedForegroundTransform) {
  throw new Error('Pointer parallax did not update the foreground layer transform');
}

const measureWindowCoverage = async (x, y) => {
  await page.mouse.move(x, y);
  await page.waitForTimeout(250);
  return page.evaluate(() => {
    const heroBounds = document.querySelector('.space-hero').getBoundingClientRect();
    const windowBounds = document.querySelector('.hero-layer--foreground img').getBoundingClientRect();
    return {
      left: heroBounds.left - windowBounds.left,
      top: heroBounds.top - windowBounds.top,
      right: windowBounds.right - heroBounds.right,
      bottom: windowBounds.bottom - heroBounds.bottom,
    };
  });
};

const windowCoverage = {
  topLeft: await measureWindowCoverage(1, 1),
  bottomRight: await measureWindowCoverage(1535, 863),
};
if (Object.values(windowCoverage).some((margins) => Object.values(margins).some((margin) => margin < 0))) {
  throw new Error(`Window layer does not cover the hero during parallax: ${JSON.stringify(windowCoverage)}`);
}

const imageStatus = await page.locator('.hero-layer img').evaluateAll((images) =>
  images.map((image) => ({
    complete: image.complete,
    naturalWidth: image.naturalWidth,
    naturalHeight: image.naturalHeight,
  })),
);
if (imageStatus.length !== 2 || imageStatus.some((image) => !image.complete || image.naturalWidth !== 2560 || image.naturalHeight !== 1440)) {
  throw new Error(`Hero layer image failure: ${JSON.stringify(imageStatus)}`);
}

const headlineMetrics = await page.locator('.hero-headline').evaluateAll((elements) =>
  elements.map((element) => {
    const bounds = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return {
      left: Math.round(bounds.left),
      top: Math.round(bounds.top),
      width: Math.round(bounds.width),
      height: Math.round(bounds.height),
      fontFamily: style.fontFamily,
    };
  }),
);

const reducedPage = await browser.newPage({
  viewport: { width: 1536, height: 864 },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
});
await reducedPage.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await reducedPage.evaluate(() => document.fonts.ready);
await reducedPage.locator('.space-hero').screenshot({
  path: new URL('implementation-hero-reduced-motion-1536x864.png', outputDirectory).pathname,
});

const reducedDurations = await reducedPage.locator('.space-hero *').evaluateAll((elements) =>
  [...new Set(elements.map((element) => getComputedStyle(element).animationDuration))],
);
if (!reducedDurations.every((duration) => Number.parseFloat(duration) <= 0.0001)) {
  throw new Error(`Reduced-motion animation durations are not suppressed: ${reducedDurations.join(', ')}`);
}

await reducedPage.close();
await browser.close();

console.log(JSON.stringify({
  heroBox,
  imageStatus,
  headlineMetrics,
  pointerParallaxChanged: initialForegroundTransform !== movedForegroundTransform,
  windowCoverage,
  reducedMotionDurations: reducedDurations,
  consoleErrors,
  pageErrors,
}, null, 2));

if (consoleErrors.length || pageErrors.length) process.exitCode = 1;
