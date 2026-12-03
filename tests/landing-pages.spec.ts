import { expect, test, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('matgarko-consent', 'declined'));
});

/** Every picture of the product on the page opens, and none is stretched. */
async function picturesOpen(page: Page) {
  const pictures = page.locator('img[src^="/landing-pages/"]');
  for (const picture of await pictures.all()) {
    await picture.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const shape = await picture.evaluate(image => {
      const { naturalWidth, naturalHeight, width, height } = image as HTMLImageElement;
      return { drawn: width / height, real: naturalWidth / naturalHeight };
    });
    expect(Math.abs(shape.drawn - shape.real)).toBeLessThan(0.02);
    await expect(picture).toHaveAttribute('alt', /.+/);
  }
  return pictures.count();
}

const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
  test.describe(`${viewport.width} wide`, () => {
    test.use({ viewport });

    test('the home page shows landing pages with three screens and a way to their page', async ({ page }) => {
      await page.goto('/');
      const section = page.locator('#landing-pages');
      await expect(section.getByRole('heading', { level: 2 })).toHaveText('اعمل صفحة هبوط لمنتجك، وحط رابطها في إعلانك');
      await expect(section.locator('img')).toHaveCount(3);
      expect(await picturesOpen(page)).toBe(3);
      expect(await sideways(page)).toBeLessThanOrEqual(1);
      await section.getByRole('link', { name: 'شوف صفحات الهبوط' }).click();
      await page.waitForURL('**/landing-pages');
    });

    test('their page explains them in both languages, with its own signup button', async ({ page }) => {
      await page.goto('/landing-pages');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('صفحة هبوط لمنتجك في دقايق، من غير مصمم');
      await expect(page.locator('main').getByRole('link', { name: 'أنشئ متجرك مجاناً' }).first()).toHaveAttribute('href', '/register');
      expect(await picturesOpen(page)).toBe(15);
      expect(await sideways(page)).toBeLessThanOrEqual(1);
      expect(await page.locator('#matgarko-route-schema').textContent()).toContain('"FAQPage"');
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.getByRole('link', { name: 'شوف الشرح بالصور' }).click();
      await page.waitForURL('**/learn/landing-pages');

      await page.goto('/en/landing-pages');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('A landing page for your product in minutes, without a designer');
      await expect(page.locator('main').getByRole('link', { name: 'Start your store free' }).first()).toHaveAttribute('href', '/en/register');
      expect(await picturesOpen(page)).toBe(15);
      expect(await sideways(page)).toBeLessThanOrEqual(1);
    });

    test('the learning centre has their guide, found by search', async ({ page }) => {
      await page.goto('/learn');
      await page.getByRole('searchbox').fill('صفحه هبوط');
      await page.getByRole('link', { name: /إزاي تعمل صفحة هبوط لمنتجك/ }).click();
      await page.waitForURL('**/learn/landing-pages');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('إزاي تعمل صفحة هبوط لمنتجك');
      await expect(page.getByText('لوحة التحكم ← التسويق ← صفحات الهبوط')).toBeVisible();
      for (const step of ['1. اعمل الصفحة', '2. أكمل الكلام في دقيقة', '3. عدّل أي جزء', '4. ضيف أجزاء وغيّر الشكل', '5. انشر وخد رابط إعلانك', '6. اعرف جابت كام طلب'])
        await expect(page.getByRole('heading', { level: 2, name: step })).toBeAttached();
      expect(await picturesOpen(page)).toBe(16);
      expect(await sideways(page)).toBeLessThanOrEqual(1);
    });
  });
}
