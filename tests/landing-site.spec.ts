import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('matgarko-consent', 'declined'));
  await page.route('https://www.googletagmanager.com/**', route => route.abort());
  await page.route('**/api/signup/v1/config', route => route.fulfill({ json: { enabled: true, baseDomain: 'matgarko.com' } }));
});

test.describe('Matgarko Arabic ecommerce SaaS landing site', () => {
  test('homepage presents the store creation offer and SEO metadata', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('إنشاء وإدارة متجر إلكتروني من الموبايل في مصر | متجركو');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /ابدأ متجرك الإلكتروني مجاناً/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://matgarko.com/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://matgarko.com/og-image.png');
    await expect(page.getByRole('heading', { level: 1, name: /افتح متجرك الإلكتروني مجاناً/ })).toBeVisible();
    await expect(page.getByText('تطبيق متجركو متاح دلوقتي على Google Play لأجهزة أندرويد.', { exact: false }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'تحميل من Google Play' })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.matgarko.merchant');
    await expect(page.getByText('منصة إنشاء متجر إلكتروني في مصر')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ابدأ متجرك في 3 خطوات' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ابدأ مجاناً، وادفع لما تبيع' })).toBeVisible();
    await expect(page.getByText('والطلبات الوهمية ببلاش').first()).toBeVisible();
    await expect(page.getByText('2,000 ج.م').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'أسئلة شائعة' })).toBeVisible();
  });

  test('homepage is usable on a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: /افتح متجرك الإلكتروني مجاناً/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /أنشئ متجرك مجاناً/ }).first()).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(hasHorizontalOverflow).toBe(false);

    await page.getByRole('button', { name: 'فتح القائمة' }).click();
    const menu = page.getByRole('navigation', { name: 'القائمة الرئيسية' });
    await expect(menu.getByRole('link', { name: 'الأسعار' })).toBeVisible();
    await menu.getByRole('link', { name: 'صفحات الهبوط' }).click();
    await page.waitForURL('**/landing-pages');
  });

  for (const path of ['/', '/en']) {
    test(`the header of ${path} fits a small laptop: its signup button is not cut off`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.goto(path);
      const box = await page.locator('header a.btn-primary').boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(1280);
    });
  }

  test('commercial navigation pages load with current positioning', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('navigation').getByRole('link', { name: 'الحلول' }).click();
    await page.waitForURL('**/solutions');
    await expect(page.getByRole('heading', { name: 'كل ما تحتاجه لإدارة متجرك من مكان واحد' })).toBeVisible();

    await page.getByRole('navigation').getByRole('link', { name: 'تصميم المتجر' }).click();
    await page.waitForURL('**/themes');
    await expect(page.getByRole('heading', { name: '17 قالب جاهز حسب نوع متجرك، بألوانك وشعارك' })).toBeVisible();
    await expect(page.locator('#themes-templates-title ~ div img')).toHaveCount(17);
    const examples = page.locator('#themes-examples-title ~ div li');
    await expect(examples).toHaveCount(6);
    for (const example of await examples.all()) {
      await example.scrollIntoViewIfNeeded();
      await expect(example.getByRole('link')).toHaveAttribute('href', /^https:\/\/demo-[a-z]+\.matgarko\.com\/$/);
      await expect.poll(() => example.locator('img').evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(480);
    }

    await page.getByRole('navigation').getByRole('link', { name: 'الدفع والشحن' }).click();
    await page.waitForURL('**/integrations');
    await expect(page.getByRole('heading', { name: 'رتّب تفاصيل الدفع والتوصيل' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'الدفع', exact: true })).toBeVisible();

    await page.getByRole('navigation').getByRole('link', { name: 'خطوات البدء' }).click();
    await page.waitForURL('**/getting-started');
    await expect(page.getByRole('heading', { name: /من إنشاء المتجر إلى أول طلب/ })).toBeVisible();

    await page.getByRole('navigation').getByRole('link', { name: 'الأسعار' }).click();
    await page.waitForURL('**/pricing');
    await expect(page.getByRole('heading', { level: 1, name: '3 ج.م على الطلب، والطلبات الوهمية ببلاش' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'البداية', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'احترافي', exact: true })).toBeVisible();
  });

  test('trust and support pages are crawlable', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByRole('heading', { name: 'متجركو يساعدك تبدأ بيع أونلاين بسهولة' })).toBeVisible();
    await expect(page.getByText('مناسب للسوق المصري')).toBeVisible();

    await page.goto('/contact');
    await expect(page.getByRole('heading', { name: 'نحن هنا لمساعدتك' })).toBeVisible();
    await expect(page.getByRole('link', { name: /واتساب \+20 108 031 2538/ })).toBeVisible();
  });

  test('registration page supports the signup journey', async ({ page }) => {
    await page.goto('/register');

    await expect(page.getByRole('heading', { name: 'ابدأ متجرك مجانًا' })).toBeVisible();
    await expect(page.locator('input[name="storeName"]')).toBeVisible();
    await expect(page.locator('input[name="subdomain"]')).toBeVisible();
  });

  test('an invitation link says so on the signup page and keeps its code for the tab', async ({ page }) => {
    await page.goto('/register?ref=PionKaword&utm_source=referral');
    await expect(page.locator('[data-referral-note]')).toContainText('دعوة تاجر');
    expect(await page.evaluate(() => sessionStorage.getItem('matgarko-referral'))).toBe('pionkaword');
    await page.goto('/register');
    await expect(page.locator('[data-referral-note]')).toBeVisible();
  });

  test('a plain signup page shows no invitation note', async ({ page }) => {
    await page.goto('/register');
    await expect(page.locator('input[name="storeName"]')).toBeVisible();
    await expect(page.locator('[data-referral-note]')).toHaveCount(0);
  });

  test('crawl files are available from public assets', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    await expect(robots).toBeOK();
    const robotsText = await robots.text();
    await expect(robotsText).toContain('Sitemap: https://matgarko.com/sitemap.xml');
    await expect(robotsText).not.toContain('Disallow: /register');

    const sitemap = await request.get('/sitemap.xml');
    await expect(sitemap).toBeOK();
    const sitemapText = await sitemap.text();
    await expect(sitemapText).toContain('<loc>https://matgarko.com/themes</loc>');
    await expect(sitemapText).toContain('<loc>https://matgarko.com/en/pricing</loc>');
    await expect(sitemapText).toContain('<loc>https://matgarko.com/en/blog/how-to-create-online-store-egypt</loc>');
    await expect(sitemapText).not.toContain('<loc>https://matgarko.com/register</loc>');
    await expect(sitemapText).not.toContain('<loc>https://matgarko.com/en/register</loc>');

    const llms = await request.get('/llms.txt');
    await expect(llms).toBeOK();
    const llmsText = await llms.text();
    await expect(llmsText).toContain('# Matgarko');
    await expect(llmsText).toContain('## Best Pages For AI Answers');
    await expect(llmsText).toContain('https://matgarko.com/pricing');
    await expect(llmsText).toContain('Languages: Arabic and English');
    await expect(llmsText).toContain('a flat 3 EGP per order, and fake orders are free');
    await expect(llmsText).toContain('https://matgarko.com/en/blog/how-to-create-online-store-egypt');

    const llmsFull = await request.get('/llms-full.txt');
    await expect(llmsFull).toBeOK();
    const llmsFullText = await llmsFull.text();
    await expect(llmsFullText).toContain('## Citation Preference');
    await expect(llmsFullText).toContain('Pro: 2,000 EGP/month with no per-order fee');

    const ogImage = await request.get('/og-image.png');
    await expect(ogImage).toBeOK();
    expect(ogImage.headers()['content-type']).toContain('image/png');

    const indexNowKey = await request.get('/43d1ff6a773e42bb8740f69cc3a723b6.txt');
    await expect(indexNowKey).toBeOK();
    await expect((await indexNowKey.text()).trim()).toBe('43d1ff6a773e42bb8740f69cc3a723b6');
  });

  test('structured data reflects the current pricing and does not advertise non-indexable pages', async ({ page }) => {
    await page.goto('/');

    const routeSchema = await page.locator('#matgarko-route-schema').textContent();
    const navigationSchema = await page.locator('#matgarko-site-navigation').textContent();

    await expect(page.locator('link[rel="alternate"][href="/llms.txt"]')).toHaveAttribute('type', 'text/markdown');
    await expect(page.locator('link[rel="alternate"][href="/llms-full.txt"]')).toHaveAttribute('type', 'text/markdown');
    expect(routeSchema).toContain('"@type":"Service"');
    expect(routeSchema).toContain('https://matgarko.com/#ecommerce-service');
    expect(routeSchema).toContain('https://matgarko.com/#webpage');
    expect(routeSchema).toContain('"@type":"FAQPage"');
    expect(routeSchema).toContain('"price":"0"');
    expect(routeSchema).not.toContain('"price":"499"');
    expect(routeSchema).toContain('"price":"2000"');
    expect(routeSchema).not.toContain('"price":"1499"');
    expect(routeSchema).not.toContain('"price":"399"');
    expect(routeSchema).not.toContain('SearchAction');
    expect(routeSchema).not.toContain('search_term_string');
    expect(navigationSchema).not.toContain('https://matgarko.com/register');
    expect(navigationSchema).not.toContain('https://matgarko.com/en/register');
  });

  test('blog articles expose article structured data', async ({ page }) => {
    await page.goto('/blog/how-to-create-online-store-egypt');

    const routeSchema = await page.locator('#matgarko-route-schema').textContent();

    expect(routeSchema).toContain('"@type":"Article"');
    expect(routeSchema).toContain('https://matgarko.com/blog/how-to-create-online-store-egypt#article');
  });

  test('missing pages and articles stay noindex without pretending to be the homepage', async ({ page }) => {
    for (const path of ['/missing-page', '/blog/missing-article', '/en/missing-page', '/en/blog/missing-article']) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
      await expect(page).toHaveTitle(/الصفحة غير موجودة|Page not found/);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
    }
  });

  test('english homepage exposes LTR content and hreflang SEO metadata', async ({ page }) => {
    await page.goto('/en');

    await expect(page).toHaveTitle('Run your online store from your phone | Matgarko');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://matgarko.com/en');
    await expect(page.locator('link[rel="alternate"][hreflang="ar-EG"]')).toHaveAttribute('href', 'https://matgarko.com/');
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://matgarko.com/en');
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', 'https://matgarko.com/');
    await expect(page.getByRole('heading', { level: 1, name: /Create an online store/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Start free, pay when you sell' })).toBeVisible();
    await expect(page.getByRole('navigation').getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/en/pricing');
    await expect(page.getByRole('link', { name: 'العربية' }).first()).toHaveAttribute('href', '/');
  });

  test('english route family is crawlable with localized content', async ({ page }) => {
    await page.goto('/en/pricing');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://matgarko.com/en/pricing');
    await expect(page.getByRole('heading', { level: 1, name: '3 EGP per order, and fake orders are free' })).toBeVisible();
    await expect(page.getByText('Fake orders are free').first()).toBeVisible();
    await expect(page.getByText('2,000 EGP').first()).toBeVisible();

    await page.goto('/en/store/restaurants');
    await expect(page.getByRole('heading', { name: /Online store builder for restaurants/ })).toBeVisible();

    await page.goto('/en/compare/shopify');
    await expect(page.getByRole('heading', { name: 'Shopify alternative for Egypt and MENA merchants' })).toBeVisible();

    await page.goto('/en/blog/how-to-create-online-store-egypt');
    await expect(page.getByRole('heading', { name: 'How to create an online store in Egypt in 2026' })).toBeVisible();
    const routeSchema = await page.locator('#matgarko-route-schema').textContent();
    expect(routeSchema).toContain('"@type":"Article"');
    expect(routeSchema).toContain('"inLanguage":"en"');
    expect(routeSchema).toContain('https://matgarko.com/en/blog/how-to-create-online-store-egypt#article');
  });
});
