/**
 * matgarko.com/services: work the Matgarko team does for a small store, at a fixed price in EGP.
 * Prices live only here; the dashboard links to the page and repeats none of them.
 */
export type StoreService = {
  id: string;
  title: string;
  /** Who it is for, in the merchant's own words. */
  need: string;
  price: number;
  /** What the price covers when it is not one flat job. */
  priceNote?: string;
  days: string;
  includes: string[];
};

export type ServiceBundle = StoreService & { separately: number; popular?: boolean };

const prices = {
  firstProducts: 150,
  extraProduct: 10,
  description: 10,
  look: 200,
  ads: 200,
  adPage: 200,
  domain: 100,
  session: 150,
};

/** «متجرك جاهز» bought piece by piece: 20 products and the look. */
const readySeparately = prices.firstProducts + 10 * prices.extraProduct + prices.look;

export const services: StoreService[] = [
  {
    id: "products",
    title: "رفع منتجاتك",
    need: "عندك المنتجات ومش لاقي وقت ترفعها.",
    price: prices.firstProducts,
    priceNote: `لأول 10 منتجات، وبعدها ${prices.extraProduct} ج.م للمنتج`,
    days: "يومين",
    includes: ["الاسم والسعر والمقاسات والألوان", "وصف قصير وواضح لكل منتج", "قص الصور وتقسيم المنتجات على أقسام"],
  },
  {
    id: "look",
    title: "شكل متجرك",
    need: "متجرك شغال بس شكله مش عاجبك.",
    price: prices.look,
    days: "يومين",
    includes: ["قالب وألوان تناسب اللي بتبيعه", "صورة غلاف وترتيب الصفحة الرئيسية", "صورة تظهر لما تبعت رابط متجرك", "اسم متجرك مكتوب بشكل مرتب لو ما عندكش لوجو"],
  },
  {
    id: "descriptions",
    title: "كتابة وصف المنتجات",
    need: "منتجاتك من غير وصف، والعملاء بيسألوا كتير.",
    price: prices.description,
    priceNote: "للمنتج، وأقل طلب 10 منتجات",
    days: "يومين",
    includes: ["وصف بالعامية أو الفصحى زي ما تحب", "المقاس والخامة وطريقة الاستخدام من كلامك", "رد على السؤال اللي عملاؤك بيكرروه"],
  },
  {
    id: "ads",
    title: "تجهيز المتجر للإعلانات",
    need: "هتعلن، وعايز فيسبوك وتيك توك يعرفوا مين اشترى.",
    price: prices.ads,
    days: "يوم",
    includes: ["ربط بيكسل ميتا وConversions API", "ربط بيكسل تيك توك لو بتعلن عليه", "رابط كتالوج منتجاتك للإعلانات", "طلب تجربة عشان نتأكد إن البيكسل شغال"],
  },
  {
    id: "ad-page",
    title: "صفحة إعلان لمنتج",
    need: "بتعلن على منتج واحد وعايز له صفحة لوحده.",
    price: prices.adPage,
    priceNote: "للصفحة",
    days: "يومين",
    includes: ["صفحة للمنتج وفيها فورم الطلب", "عرض على القطعتين أو التلاتة لو حابب", "كلام الصفحة من معلوماتك وصورك"],
  },
  {
    id: "domain",
    title: "ربط الدومين",
    need: "عايز متجرك باسمك من غير matgarko في الرابط.",
    price: prices.domain,
    priceNote: "من غير سعر الدومين نفسه واشتراك إضافة الدومين في متجركو",
    days: "من يوم إلى 3 أيام",
    includes: ["نختار معاك اسم مناسب", "نظبط الإعدادات ونتأكد إن المتجر بيفتح", "الدومين باسمك إنت"],
  },
  {
    id: "session",
    title: "جلسة شرح على متجرك",
    need: "عايز تتعلم وتدير متجرك بنفسك.",
    price: prices.session,
    priceNote: "45 دقيقة",
    days: "بميعاد",
    includes: ["مكالمة ومشاركة شاشة على متجرك", "نراجع المتجر بعين العميل", "قائمة قصيرة باللي تعمله بعدها"],
  },
];

export const bundles: ServiceBundle[] = [
  {
    id: "ready",
    title: "متجرك جاهز",
    need: "لسه بتبدأ وعايز متجر تبعت رابطه لعملائك.",
    price: 400,
    separately: readySeparately,
    popular: true,
    days: "3 أيام",
    includes: ["رفع لحد 20 منتج بوصفهم", "شكل المتجر: القالب والألوان والغلاف", "أسعار الشحن وطرق الدفع", "صفحات الاستبدال والشحن ببياناتك", "طلب تجربة قبل التسليم"],
  },
  {
    id: "sell",
    title: "متجرك جاهز للإعلانات",
    need: "ناوي تعلن على طول وعايز كل حاجة مظبوطة.",
    price: 700,
    separately: readySeparately + prices.ads + prices.adPage,
    days: "5 أيام",
    includes: ["كل اللي في «متجرك جاهز»", "ربط البيكسل والكتالوج", "صفحة إعلان لمنتج واحد"],
  },
];

export const serviceSteps = [
  { title: "ابعت لنا على واتساب", text: "اضغط على الخدمة، والرسالة هتتكتب لوحدها. قول لنا بتبيع إيه." },
  { title: "نتفق", text: "نأكد لك السعر والميعاد، وتحوّل فودافون كاش أو إنستاباي." },
  { title: "نشتغل ونسلّمك", text: "تراجع الشغل على موبايلك، وليك مرة تعديلات من غير فلوس." },
];

export const serviceFaq = [
  { question: "ينفع أعمل ده كله بنفسي؟", answer: "أيوه. كل ده تقدر تعمله بنفسك من لوحة التحكم، وفي مركز التعلّم شرح خطوة بخطوة. الخدمات للي عايز يوفر وقته." },
  { question: "هحتاج أديكم الباسورد؟", answer: "لأ. هتضيفنا من «فريق العمل» في لوحة التحكم، وتشيلنا لما نخلّص. ومش هنطلب باسورد فيسبوك ولا بيانات بطاقتك." },
  { question: "أدفع إمتى وإزاي؟", answer: "بعد ما نتفق وقبل ما نبدأ، بفودافون كاش أو إنستاباي. ولو ما قدرناش ننفذ طلبك، فلوسك بترجع كاملة." },
  { question: "إيه المطلوب مني؟", answer: "صور المنتجات والأسعار والمقاسات، وأسعار الشحن. تبعتهم على واتساب أو في ملف إكسيل. والميعاد بيبدأ لما يوصلوا." },
  { question: "هتعملوا لي الإعلانات؟", answer: "لأ، بنجهّز متجرك للإعلانات بس. تشغيل الإعلانات وميزانيتها عندك أو مع ميديا باير." },
  { question: "بتضمنوا مبيعات؟", answer: "لأ، ومحدش يقدر يضمنها. بنضمن إن اللي اتفقنا عليه يتعمل ويشتغل." },
  { question: "الخدمات دي لمين؟", answer: "لأصحاب المتاجر على متجركو في مصر. لو لسه ما عندكش متجر، افتحه مجاناً الأول." },
];

export const formatServicePrice = (value: number) => `${value.toLocaleString("en-US")} ج.م`;

/** The store a merchant came from (the dashboard's link carries its host); anything else is ignored. */
export function storeFromSearch(search: string): string | undefined {
  const value = new URLSearchParams(search).get("store")?.trim().toLowerCase();
  return value && value.length <= 100 && /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(value) ? value : undefined;
}

export function serviceMessage(service: StoreService, store?: string): string {
  return `السلام عليكم، عايز خدمة «${service.title}» (${formatServicePrice(service.price)}).\n${store ? `متجري: ${store}` : "رابط متجري: "}`;
}
