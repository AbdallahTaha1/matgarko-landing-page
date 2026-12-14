import { expect, test } from '@playwright/test';

test('a guide shows its videos as pictures and loads YouTube only on press', async ({ page }) => {
  const youtube: string[] = [];
  page.on('request', (request) => {
    if (/youtube|ytimg/.test(request.url())) youtube.push(request.url());
  });
  await page.route(/youtube/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '' }));
  await page.goto('/learn/add-product');

  await expect(page.locator('figure img[src^="/learn/video-"]')).toHaveCount(2);
  expect(youtube).toEqual([]);
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(schemas.join()).toContain('"VideoObject"');

  await page.getByRole('link', { name: /تشغيل الفيديو: إزاي تضيف أول منتج/ }).click();
  await expect(page.locator('iframe[src^="https://www.youtube-nocookie.com/embed/k9Gg0ZGAOUo"]')).toBeVisible();
  expect(page.url()).toContain('/learn/add-product');
});

test('a guide without a video has no video section', async ({ page }) => {
  await page.goto('/learn/coupons');
  await expect(page.locator('#learn-videos')).toHaveCount(0);
});
