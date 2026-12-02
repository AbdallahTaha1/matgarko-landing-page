import { expect, test } from '@playwright/test';

test.describe('services page', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('asks for a service on WhatsApp with the store the dashboard sent', async ({ page }) => {
    await page.goto('/services?store=my-shop.matgarko.com');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    const links = page.getByRole('link', { name: /^اطلبها على واتساب/ });
    await expect(links).toHaveCount(9);
    const href = new URL((await links.first().getAttribute('href'))!);
    expect(href.origin + href.pathname).toBe('https://wa.me/201080312538');
    expect(href.searchParams.get('text')).toContain('«متجرك جاهز» (400 ج.م)');
    expect(href.searchParams.get('text')).toContain('my-shop.matgarko.com');
    // Each button is told apart by its service, and the page never scrolls sideways.
    const names = await links.evaluateAll((all) => all.map((link) => link.getAttribute('aria-label')));
    expect(new Set(names).size).toBe(names.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('ignores a store that is not a host name', async ({ page }) => {
    await page.goto('/services?store=' + encodeURIComponent('<b>call 0100</b>'));
    const text = new URL((await page.getByRole('link', { name: /^اطلبها على واتساب/ }).first().getAttribute('href'))!).searchParams.get('text');
    expect(text).toMatch(/رابط متجري: $/);
    expect(text).not.toContain('0100');
  });
});
