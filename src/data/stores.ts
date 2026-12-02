import type { AppLanguage } from "@/lib/i18n";

type Localized = Record<AppLanguage, string>;

export type ShowcaseStore = {
  /** The picture's name in public/stores, taken by scripts/shoot-stores.mjs. */
  key: string;
  name: Localized;
  category: Localized;
  url: string;
  /** Products in the store rounded down, shown from a hundred up. */
  productsOver?: number;
};

/** Live merchant stores, picked on 2 December 2026 by customers' orders, visits, product count and looks. */
export const showcaseStores: ShowcaseStore[] = [
  {
    key: "pionka",
    name: { ar: "Pionka", en: "Pionka" },
    category: { ar: "إكسسوارات شعر", en: "Hair accessories" },
    url: "https://pionkaword.matgarko.com/",
    productsOver: 100,
  },
  {
    key: "77scrubs",
    name: { ar: "77Scrubs", en: "77Scrubs" },
    category: { ar: "سكرابز طبية", en: "Medical scrubs" },
    url: "https://77scrubs.matgarko.com/",
  },
  {
    key: "cute-kids",
    name: { ar: "Cute Kids", en: "Cute Kids" },
    category: { ar: "ملابس أطفال", en: "Kids' clothing" },
    url: "https://cute-kids.matgarko.com/",
  },
  {
    key: "solyora",
    name: { ar: "Solyora", en: "Solyora" },
    category: { ar: "ميك أب وعناية", en: "Makeup and beauty" },
    url: "https://solyora.matgarko.com/",
    productsOver: 300,
  },
  {
    key: "recloth",
    name: { ar: "Recloth", en: "Recloth" },
    category: { ar: "ملابس رجالي", en: "Menswear" },
    url: "https://recloth-egypt.matgarko.com/",
  },
  {
    key: "ahmedhelmi",
    name: { ar: "مكتبة أحمد حلمي", en: "Ahmed Helmi Stationery" },
    category: { ar: "أدوات مكتبية ومدرسية", en: "Stationery" },
    url: "https://www.ahmedhelmistore.com/",
    productsOver: 200,
  },
  {
    key: "aloostore",
    name: { ar: "Aloostore", en: "Aloostore" },
    category: { ar: "إكسسوارات موبايل", en: "Phone accessories" },
    url: "https://aloostore90.matgarko.com/",
    productsOver: 500,
  },
  {
    key: "beitak-ahla",
    name: { ar: "لمسة بيتك", en: "Lamset Beitak" },
    category: { ar: "أدوات مطبخ وديكور", en: "Kitchen and decor" },
    url: "https://beitak-ahla.matgarko.com/",
    productsOver: 100,
  },
  {
    key: "almasa",
    name: { ar: "Almasa Store", en: "Almasa Store" },
    category: { ar: "عناية شخصية وتجميل", en: "Personal care" },
    url: "https://masaabdo.matgarko.com/",
    productsOver: 400,
  },
  {
    key: "yabalash",
    name: { ar: "يا بلاش", en: "Ya Balash" },
    category: { ar: "ملابس حريمي وأطفال", en: "Clothing" },
    url: "https://www.yabalash.online/",
    productsOver: 100,
  },
  {
    key: "lamsa",
    name: { ar: "لمسة", en: "Lamsa" },
    category: { ar: "ملابس بيت وخروج", en: "Clothing and homewear" },
    url: "https://diva-online-store.matgarko.com/",
  },
  {
    key: "elkayanfood",
    name: { ar: "الكيان فود", en: "Elkayan Food" },
    category: { ar: "أغذية ومجمدات", en: "Food and frozen goods" },
    url: "https://elkayanfood.matgarko.com/",
  },
];
