// Retakes the store pictures on the home page: `node scripts/shoot-stores.mjs <folder>`, then save
// each PNG as a 480×600 webp in public/stores. Add or remove stores in src/data/stores.ts as well.
import { chromium, devices } from '@playwright/test';

const folder = process.argv[2];
if (!folder) throw new Error('Pass the folder to save the pictures in.');

const stores = {
  pionka: 'https://pionkaword.matgarko.com/',
  '77scrubs': 'https://77scrubs.matgarko.com/',
  'cute-kids': 'https://cute-kids.matgarko.com/',
  solyora: 'https://solyora.matgarko.com/',
  recloth: 'https://recloth-egypt.matgarko.com/',
  ahmedhelmi: 'https://www.ahmedhelmistore.com/',
  'beitak-ahla': 'https://beitak-ahla.matgarko.com/',
  aloostore: 'https://aloostore90.matgarko.com/',
  almasa: 'https://masaabdo.matgarko.com/',
  yabalash: 'https://www.yabalash.online/',
  lamsa: 'https://diva-online-store.matgarko.com/',
  elkayanfood: 'https://elkayanfood.matgarko.com/',
};

const browser = await chromium.launch();
// webdriver stays true, so the stores do not count these visits.
const context = await browser.newContext({ ...devices['Pixel 5'], locale: 'ar-EG', viewport: { width: 393, height: 491 } });
for (const [key, url] of Object.entries(stores)) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  // The tab bar and the WhatsApp button float over the page.
  await page.evaluate(() => {
    for (const element of document.querySelectorAll('body *'))
      if (getComputedStyle(element).position === 'fixed') element.style.setProperty('display', 'none', 'important');
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${folder}/${key}.png` });
  console.log(key);
  await page.close();
}
await browser.close();
