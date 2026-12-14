import { expect, test } from '@playwright/test';

test('each blog article offers the three after it', async ({ page }) => {
  await page.goto('/blog/calculate-real-profit-per-order-cod-egypt');
  await expect(page.locator('h2:has-text("مقالات أخرى") + div a[href="/blog/how-to-create-online-store-egypt"]').first()).toBeVisible();

  await page.goto('/en/blog/calculate-real-profit-per-order-cod-egypt');
  await expect(page.locator('section[aria-labelledby="more-articles"] a')).toHaveCount(3);
});

test('the country pages lead to their neighbours', async ({ page }) => {
  await page.goto('/ar-sa/pricing');
  await expect(page.locator('main a[href="/ar-sa/cod"]')).toBeVisible();
  await expect(page.locator('main a[href="/ar-sa/compare/salla"]')).toBeVisible();

  await page.goto('/ar-ae/cod');
  await expect(page.locator('nav[aria-labelledby="country-cod-elsewhere"] a')).toHaveCount(5);
  await expect(page.locator('a[href="/ar-sa/compare/salla"]')).toHaveCount(0);
  await expect(page.locator('footer a[href="/answers"]')).toBeVisible();
});
