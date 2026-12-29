
import { test, expect } from '@playwright/test';
test.use({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true
})

test('TC_UI_011 - responsiveness', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('body')).toBeVisible();
  await expect(page.locator('body')).not.toBeEmpty();
  const webwidth = await page.locator('body').evaluate((element) => element.scrollWidth);
  const mobilewidth = await page.evaluate(() => window.innerWidth);
  expect(webwidth).toBeLessThanOrEqual(mobilewidth);
  expect(mobilewidth).toBe(390);
});
