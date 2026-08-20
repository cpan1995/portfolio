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

await page.goto('http://127.0.0.1:4173/explore', { waitUntil: 'networkidle' });
const triggerCount = await page.locator('.explore-timeline__trigger').count();
if (triggerCount !== 7) throw new Error(`Expected seven modal triggers, got ${triggerCount}`);

await page.locator('.explore-timeline__trigger').nth(1).click();
await page.waitForTimeout(190);
await page.screenshot({ path: new URL('crt-modal-power-on-1440x900.png', outputDirectory).pathname });

await page.getByRole('dialog', { name: 'Software Engineer resume details' }).waitFor();
await page.waitForTimeout(450);
await page.screenshot({ path: new URL('crt-modal-open-1440x900.png', outputDirectory).pathname });

await page.getByRole('button', { name: 'Close modal' }).click();
await page.waitForTimeout(270);
await page.screenshot({ path: new URL('crt-modal-power-off-1440x900.png', outputDirectory).pathname });
await page.locator('.crt-modal').waitFor({ state: 'detached', timeout: 2000 });

const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
if (bodyOverflow !== '') throw new Error(`Body scroll lock was not restored: ${bodyOverflow}`);

const modalTitles = [];
for (let index = 0; index < triggerCount; index += 1) {
  await page.locator('.explore-timeline__trigger').nth(index).click();
  await page.getByRole('dialog').waitFor();
  await page.waitForTimeout(580);
  modalTitles.push(await page.locator('.experience-modal h1').innerText());
  await page.getByRole('button', { name: 'Close modal' }).click();
  await page.locator('.crt-modal').waitFor({ state: 'detached', timeout: 2000 });
}

await browser.close();
console.log(JSON.stringify({ triggerCount, modalTitles, bodyOverflow, errors }, null, 2));
if (errors.length) process.exitCode = 1;
