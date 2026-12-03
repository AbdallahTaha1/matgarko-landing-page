import type { AppLanguage } from "@/lib/i18n";

/** The day the home page's facts were last checked against the product; shown on the page and in its structured data. */
export const HOME_UPDATED = "2026-11-19";

export type HomeContent = {
  hero: {
    kicker: string;
    titleLine1: string;
    /** Second line: plain words, then the words that get the orange swash. */
    titleLine2: string;
    titleMark: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    trust: string[];
    /** What the store can do, as a sliding row of chips under the buttons. */
    chips: string[];
    mock: {
      dashboard: string;
      greeting: string;
      waiting: string;
      stats: Array<{ label: string; value: string }>;
      ordersTitle: string;
      orders: Array<{ name: string; place: string; amount: string; action?: string; done?: string }>;
      toast: { title: string; text: string };
      caption: string;
      storeAlt: string;
    };
  };
  stores: {
    title: string;
    lead: string;
    opensNewTab: string;
    productsOver: (count: number) => string;
  };
  /** «ما هي متجركو؟»: the page's plain definition, written to be quoted on its own. */
  whatIs: {
    kicker: string;
    title: string;
    text: string;
    audience: string;
    cards: Array<{ title: string; text: string }>;
    factsTitle: string;
    facts: Array<{ label: string; value: string }>;
    updated: string;
  };
  features: {
    kicker: string;
    title: string;
    lead: string;
    items: Array<{ title: string; text: string }>;
    more: string;
  };
  templates: {
    kicker: string;
    title: string;
    lead: string;
    items: Array<{ key: string; name: string; kind: string }>;
    alt: (name: string, kind: string) => string;
    open: (name: string) => string;
    /** Some of the templates again, each in a demo store of another line of business: its key, what it sells, its template. */
    examples: Array<{ key: string; kind: string; template: string }>;
    exampleOf: (template: string) => string;
    exampleAlt: (template: string, kind: string) => string;
    openExample: (template: string, kind: string) => string;
    aiTitle: string;
    aiText: string;
    aiBadge: string;
    note: string;
    more: string;
  };
  steps: {
    kicker: string;
    title: string;
    lead: string;
    items: Array<{ title: string; text: string }>;
    cta: string;
  };
  pricing: {
    kicker: string;
    title: string;
    lead: string;
    monthly: string;
    perOrder: string;
    noPerOrderFee: string;
    fakeFree: string;
    welcome: string;
    popular: string;
    included: string;
    compare: string;
    note: string;
  };
  /** The fake-order shield, shown as an order list with warning chips. */
  shield: {
    kicker: string;
    title: string;
    lead: string;
    points: string[];
    orders: Array<{ number: string; place: string; amount: string; flag?: string; tone?: "warn" | "danger" }>;
    listTitle: string;
    free: string;
  };
  /** Matgarko against EasyOrders, the rival merchants compare with. */
  versus: {
    kicker: string;
    title: string;
    lead: string;
    us: string;
    them: string;
    rows: Array<{ label: string; us: string; them: string }>;
    note: string;
    link: string;
  };
  faq: {
    kicker: string;
    title: string;
    lead: string;
    more: string;
    all: string;
  };
  cta: {
    title: string;
    lead: string;
    linkLabel: string;
    primary: string;
    secondary: string;
  };
  /** The bar that stays at the bottom of a phone's screen once the hero has scrolled away. */
  sticky: {
    text: string;
    cta: string;
  };
};

export const homeContent: Record<AppLanguage, HomeContent> = {
  ar: {
    hero: {
      kicker: "منصة إنشاء متجر إلكتروني في مصر",
      titleLine1: "افتح متجرك الإلكتروني",
      titleLine2: "مجاناً وأول",
      titleMark: "20 طلب علينا",
      lead: "افتح متجر باسمك في دقايق، استقبل الطلبات بالدفع عند الاستلام أو أونلاين، وتابع كل حاجة من لوحة تحكم بالعربي. من غير مبرمج.",
      primaryCta: "أنشئ متجرك مجاناً",
      secondaryCta: "شوف الأسعار",
      trust: ["بدون اشتراك شهري", "3 ج.م بس على الطلب", "الطلبات الوهمية ببلاش"],
      chips: [
        "الدفع عند الاستلام",
        "بطاقات عبر Paymob وKashier",
        "تحويل إنستاباي أو محفظة",
        "درع الطلبات الوهمية",
        "Meta Pixel وConversions API",
        "بكسل TikTok",
        "كتالوج Meta وTikTok وGoogle",
        "17 قالب جاهز حسب نوع متجرك",
        "«صمّم متجري» بالذكاء الاصطناعي",
        "كوبونات وعروض كمية",
        "طلبات لم تكتمل",
        "صفحات هبوط للمنتجات",
        "أسعار شحن لكل محافظة",
        "دومين خاص",
        "استيراد من Excel",
        "تطبيق أندرويد",
      ],
      mock: {
        dashboard: "لوحة التحكم",
        greeting: "صباح الخير",
        waiting: "عندك 3 طلبات جديدة مستنية تأكيدك.",
        stats: [
          { label: "مبيعات اليوم", value: "4,820 ج.م" },
          { label: "طلبات اليوم", value: "12 طلب" },
        ],
        ordersTitle: "أحدث الطلبات",
        orders: [
          { name: "سيروم فيتامين سي", place: "المعادي", amount: "640 ج.م", action: "تأكيد الطلب" },
          { name: "طقم عناية بالبشرة", place: "طنطا", amount: "1,150 ج.م", action: "تسليم للمندوب" },
          { name: "عطر ورد", place: "الإسكندرية", amount: "480 ج.م", done: "اتسلّم" },
        ],
        toast: { title: "طلب جديد", text: "640 ج.م · الدفع عند الاستلام" },
        caption: "بيانات توضيحية لمتجر تجريبي.",
        storeAlt: "شكل متجر على متجركو من الموبايل بقالب «لمسة»",
      },
    },
    stores: {
      title: "متاجر حقيقية شغالة على متجركو",
      lead: "أكتر من 300 متجر اتفتح على متجركو. افتح أي واحد وشوف بنفسك شكل المتجر اللي هتطلع بيه.",
      opensNewTab: "(يفتح في تبويب جديد)",
      productsOver: (count) => `أكتر من ${count} منتج`,
    },
    whatIs: {
      kicker: "تعرّف على متجركو",
      title: "ما هي متجركو؟",
      text: "متجركو منصة مصرية لإنشاء المتاجر الإلكترونية بدون برمجة. بتفتح متجر باسمك في دقايق، وتضيف منتجاتك، وتستقبل الطلبات وتتابعها من لوحة تحكم بالعربي أو من تطبيق أندرويد.",
      audience: "لكل تاجر بيبيع على فيسبوك أو إنستجرام أو تيك توك أو واتساب، وعاوز متجر حقيقي من غير مبرمج ولا اشتراك شهري.",
      cards: [
        { title: "متجر باسمك", text: "بشعارك وألوانك على رابط من متجركو، أو على دومينك الخاص بـ 30 ج.م في الشهر." },
        { title: "فلوسك بتوصلك إنت", text: "الدفع عند الاستلام، وتحويل إنستاباي أو محفظة، والبطاقات عبر حسابك في Paymob أو Kashier. متجركو ما بياخدش نسبة من مبيعاتك." },
        { title: "الشحن بطريقتك", text: "متجركو ما بيوصّلش الطلبات. إنت بتشحن مع شركتك أو مندوبك، وبتحدد سعر التوصيل لكل محافظة ومنطقة." },
        { title: "بتدفع لما تبيع", text: "بدون اشتراك شهري: 3 ج.م ثابتة على الطلب، وأول 20 طلب علينا، والطلب الوهمي ببلاش." },
      ],
      factsTitle: "متجركو في سطور",
      facts: [
        { label: "النوع", value: "منصة إنشاء متاجر إلكترونية بدون برمجة" },
        { label: "السعر في مصر", value: "0 ج.م شهرياً + 3 ج.م على الطلب، أو 2,000 ج.م شهرياً بدون رسوم على الطلب" },
        { label: "طرق الدفع في المتجر", value: "الدفع عند الاستلام، تحويل إنستاباي أو محفظة، وبطاقات عبر Paymob أو Kashier" },
        { label: "الشحن", value: "مع شركة الشحن أو المندوب اللي التاجر يختاره، بسعر لكل محافظة ومنطقة" },
        { label: "إدارة المتجر", value: "لوحة تحكم من المتصفح وتطبيق أندرويد على Google Play" },
        { label: "اللغة والدعم", value: "عربي وإنجليزي، والدعم بالعربي على واتساب" },
      ],
      updated: "آخر تحديث: نوفمبر 2026",
    },
    features: {
      kicker: "كل اللي محتاجه",
      title: "أدوات بسيطة تخلي متجرك يبيع",
      lead: "بتدير شغلك لوحدك؟ دي الأدوات اللي هتستخدمها كل يوم.",
      items: [
        { title: "المنتجات والمخزون", text: "ارفع الصور والأسعار والمقاسات والألوان، وصورة لكل لون، أو استورد لحد 500 منتج من ملف Excel." },
        { title: "الطلبات", text: "كل طلب بحالته وزر خطوته الجاية، مع اتصال وواتساب بالعميل، فاتورة PDF، وتصدير الطلبات لملف Excel." },
        { title: "الدفع", text: "الدفع عند الاستلام، وتحويل إنستاباي أو محفظة بصورة التحويل، والبطاقات عبر حسابك في Paymob أو Kashier." },
        { title: "الشحن", text: "جمّع المحافظات في مناطق توصيل بسعر لكل منطقة، وشريط «باقي كذا على الشحن المجاني» في السلة." },
        { title: "العروض والكوبونات", text: "كوبونات خصم، عروض كمية زي «اشتري 2 ووفّر 10%»، وأسعار قبل وبعد الخصم بمواعيد." },
        { title: "إعلانات فيسبوك وتيك توك", text: "بكسل ميتا مع Conversions API، بكسل تيك توك، تحليلات جوجل، وكتالوج منتجات لـMeta وTikTok وGoogle." },
        { title: "صفحات هبوط و«اطلب الآن»", text: "اعمل لمنتجك صفحة هبوط فيها عروضه ونموذج الطلب، وزر «اطلب الآن» في صفحة المنتج. والمتجر خفيف بيفتح في متصفح فيسبوك وتيك توك حتى على الموبايلات القديمة." },
        { title: "طلبات لم تكتمل", text: "اللي كتب رقمه ومشي بيظهرلك، تكلمه على واتساب برسالة جاهزة وتحوّله لطلب." },
        { title: "الإحصائيات والأرباح", text: "مبيعاتك وأرباحك بعد التكلفة، مصدر كل طلب وكل زيارة، ونسبة التسليم الفعلية." },
      ],
      more: "كل الحلول بالتفصيل",
    },
    templates: {
      kicker: "تصميم المتجر",
      title: "17 قالب جاهز حسب نوع متجرك، وغيّر الشكل وقت ما تحب",
      lead: "قوالب للملابس والمجوهرات والإلكترونيات والحلويات والبقالة وغيرها. افتح مثال أي قالب، وشوف متجرك بيه قبل ما تستخدمه. منتجاتك وكلامك بيفضلوا زي ما هما.",
      items: [
        { key: "lamsa", name: "لمسة", kind: "ملابس حريمي" },
        { key: "dibaj", name: "ديباج", kind: "عبايات وأزياء محتشمة" },
        { key: "volt", name: "فولت", kind: "إلكترونيات" },
        { key: "maison", name: "ميزون", kind: "عطور وبخور" },
        { key: "sukkar", name: "سكّر", kind: "حلويات ومخبوزات" },
        { key: "sayegh", name: "الصايغ", kind: "ذهب ومجوهرات" },
        { key: "sanaa", name: "صنعة", kind: "هدايا وشغل يدوي" },
        { key: "hyper", name: "هايبر", kind: "عروض ومنتجات متنوعة" },
        { key: "malaab", name: "ملعب", kind: "ملابس وأدوات رياضية" },
        { key: "baqala", name: "بقالة", kind: "بقالة" },
        { key: "warraq", name: "ورّاق", kind: "كتب وأدوات مكتبية" },
        { key: "nadara", name: "نضارة", kind: "عناية بالبشرة" },
        { key: "maamal", name: "معمل", kind: "عناية ومكياج" },
        { key: "sighar", name: "صغار", kind: "أطفال وألعاب" },
        { key: "rukn", name: "ركن", kind: "أثاث وديكور" },
        { key: "trend", name: "تريند", kind: "ملابس شبابي" },
        { key: "classic", name: "كلاسيك", kind: "بيت وديكور" },
      ],
      alt: (name, kind) => `قالب «${name}» لمتجر ${kind} على متجركو، من الموبايل`,
      open: (name) => `افتح مثال قالب «${name}» في صفحة جديدة`,
      examples: [
        { key: "khatwa", kind: "أحذية", template: "ديباج" },
        { key: "shanta", kind: "شنط ومحافظ", template: "ميزون" },
        { key: "bunn", kind: "قهوة", template: "سكّر" },
        { key: "athar", kind: "نظارات وساعات", template: "الصايغ" },
        { key: "market", kind: "خضار وفاكهة", template: "بقالة" },
        { key: "natural", kind: "عسل ومكسرات", template: "صنعة" },
      ],
      exampleOf: (template) => `قالب «${template}»`,
      exampleAlt: (template, kind) => `متجر ${kind} بقالب «${template}» على متجركو، من الموبايل`,
      openExample: (template, kind) => `افتح مثال متجر ${kind} بقالب «${template}» في صفحة جديدة`,
      aiTitle: "«صمّم متجري»",
      aiText: "اكتب إنت بتبيع إيه والشكل اللي تحبه، ويقترحلك شكل كامل لمتجرك تشوفه قبل ما تستخدمه.",
      aiBadge: "بالذكاء الاصطناعي",
      note: "كل صورة من متجر تجريبي بالقالب. اضغط عليها وافتحه.",
      more: "شوف القوالب الـ17 كلها",
    },
    steps: {
      kicker: "طريقة البدء",
      title: "ابدأ متجرك في 3 خطوات",
      lead: "بدون خبرة تقنية وبدون انتظار.",
      items: [
        { title: "سجّل واختار اسم متجرك", text: "حساب ورابط خاص بيك في دقيقة." },
        { title: "أضف منتجاتك", text: "صور وأسعار وأقسام من لوحة التحكم." },
        { title: "استقبل أول طلب", text: "شارك رابط متجرك مع عملائك وابدأ متابعة الطلبات." },
      ],
      cta: "اعرف الخطوات بالتفصيل",
    },
    pricing: {
      kicker: "الأسعار",
      title: "ابدأ مجاناً، وادفع لما تبيع",
      lead: "نفس أدوات المتجر في كل الباقات. الفرق في الاشتراك ورسوم الطلب، وكل الأسعار بالجنيه المصري.",
      monthly: "شهرياً",
      perOrder: "على الطلب",
      noPerOrderFee: "بدون رسوم على الطلب",
      fakeFree: "والطلبات الوهمية ببلاش",
      welcome: "أول 20 طلب علينا",
      popular: "الأنسب للبداية",
      included: "كل الباقات تشمل",
      compare: "قارن الباقات بالتفصيل",
      note: "سعر ثابت على الطلب مهما كانت قيمته. الطلبات الوهمية ببلاش، وطلب واتساب اللي بتسجله بنفسك بجنيه واحد.",
    },
    shield: {
      kicker: "درع الطلبات الوهمية",
      title: "اعرف الطلب الوهمي قبل ما تشحنه",
      lead: "كل طلب بيتفحص لحظة ما يتعمل، وبيظهرلك تنبيه جنبه قبل ما تأكده. والطلب الوهمي اللي تلغيه مش بتدفع عليه حاجة.",
      points: [
        "«رقم مكرر»: نفس الرقم له طلب تاني مفتوح في آخر 24 ساعة.",
        "«طلبات كتير»: 3 طلبات من نفس الرقم في يوم، أو 6 من نفس الاتصال في ساعة.",
        "«رفض سابقًا»: صاحب الرقم رفض يستلم قبل كده.",
        "احظر أي رقم بضغطة، فمايقدرش يطلب من متجرك تاني.",
      ],
      orders: [
        { number: "#1048", place: "مدينة نصر", amount: "450 ج.م" },
        { number: "#1049", place: "مدينة نصر", amount: "450 ج.م", flag: "رقم مكرر", tone: "warn" },
        { number: "#1050", place: "الجيزة", amount: "780 ج.م", flag: "رفض سابقًا", tone: "danger" },
        { number: "#1051", place: "الإسكندرية", amount: "320 ج.م" },
      ],
      listTitle: "طلبات النهارده",
      free: "الطلب الوهمي اللي اتعلّم عليه واتلغى = 0 ج.م",
    },
    versus: {
      kicker: "قبل ما تختار",
      title: "قارن بنفسك مع إيزي أوردرز",
      lead: "نفس فكرة الدفع على الطلب، بس الطلبات الوهمية ببلاش، والباقة الكبيرة بحوالي تلت سعرهم.",
      us: "متجركو",
      them: "إيزي أوردرز",
      rows: [
        { label: "الطلب الوهمي الملغي", us: "ببلاش", them: "بيتحسب" },
        { label: "باقة بدون رسوم على الطلب", us: "2,000 ج.م شهرياً", them: "100 دولار (حوالي 5,600 ج.م)" },
        { label: "العملة", us: "جنيه مصري", them: "دولار" },
      ],
      note: "أسعار إيزي أوردرز من صفحة أسعارهم في 7 نوفمبر 2026، بسعر 56 ج.م للدولار.",
      link: "المقارنة كاملة",
    },
    faq: {
      kicker: "إجابات قبل ما تبدأ",
      title: "أسئلة شائعة",
      lead: "إجابات سريعة قبل ما تبدأ.",
      more: "عندك سؤال تاني؟ كلمنا على واتساب",
      all: "كل الأسئلة والإجابات",
    },
    cta: {
      title: "رابط متجرك مستنيك",
      lead: "احجزه دلوقتي، وجهّز متجرك وابدأ استقبال الطلبات من عملائك في مصر.",
      linkLabel: "رابط متجرك",
      primary: "أنشئ متجرك مجاناً",
      secondary: "كلمنا على واتساب",
    },
    sticky: {
      text: "بدون اشتراك · أول 20 طلب علينا",
      cta: "أنشئ متجرك",
    },
  },
  en: {
    hero: {
      kicker: "Online store builder for Egypt",
      titleLine1: "Create an online store free",
      titleLine2: "and your first",
      titleMark: "20 orders are on us",
      lead: "Open a store in your name in minutes, take cash-on-delivery or online orders, and follow everything from one dashboard. No developer needed.",
      primaryCta: "Create your store free",
      secondaryCta: "See pricing",
      trust: ["No monthly fee", "Just 3 EGP per order", "Fake orders are free"],
      chips: [
        "Cash on delivery",
        "Cards via Paymob and Kashier",
        "InstaPay or wallet transfer",
        "Fake-order shield",
        "Meta Pixel and Conversions API",
        "TikTok Pixel",
        "Meta, TikTok and Google catalog",
        "17 ready templates by kind of store",
        "AI store designer",
        "Coupons and quantity offers",
        "Abandoned checkouts",
        "Product landing pages",
        "Delivery prices by area",
        "Your own domain",
        "Excel import",
        "Android app",
      ],
      mock: {
        dashboard: "Dashboard",
        greeting: "Good morning",
        waiting: "3 new orders are waiting for you.",
        stats: [
          { label: "Today's sales", value: "4,820 EGP" },
          { label: "Today's orders", value: "12 orders" },
        ],
        ordersTitle: "Latest orders",
        orders: [
          { name: "Vitamin C serum", place: "Maadi", amount: "640 EGP", action: "Confirm order" },
          { name: "Skin care set", place: "Tanta", amount: "1,150 EGP", action: "Hand to courier" },
          { name: "Rose perfume", place: "Alexandria", amount: "480 EGP", done: "Delivered" },
        ],
        toast: { title: "New order", text: "640 EGP · Cash on delivery" },
        caption: "Sample data for a demo store.",
        storeAlt: "A Matgarko store on a phone, in the Lamsa template",
      },
    },
    stores: {
      title: "Real stores running on Matgarko",
      lead: "More than 300 stores have opened on Matgarko. Open any of them to see the kind of store you will launch.",
      opensNewTab: "(opens in a new tab)",
      productsOver: (count) => `${count}+ products`,
    },
    whatIs: {
      kicker: "Meet Matgarko",
      title: "What is Matgarko?",
      text: "Matgarko is an Egyptian no-code platform for creating online stores. You open a store in your name in minutes, add your products, and take and follow orders from an Arabic dashboard or the Android app.",
      audience: "For any merchant who sells on Facebook, Instagram, TikTok or WhatsApp and wants a real store with no developer and no monthly fee.",
      cards: [
        { title: "A store in your name", text: "With your logo and colours on a Matgarko link, or on your own domain for 30 EGP a month." },
        { title: "Your money comes to you", text: "Cash on delivery, InstaPay or wallet transfer, and cards through your own Paymob or Kashier account. Matgarko takes no share of your sales." },
        { title: "Ship your way", text: "Matgarko does not deliver orders. You ship with your courier and set the delivery price for each governorate and area." },
        { title: "Pay when you sell", text: "No monthly fee: a flat 3 EGP per order, your first 20 orders on us, and fake orders free." },
      ],
      factsTitle: "Matgarko at a glance",
      facts: [
        { label: "Type", value: "No-code online store builder" },
        { label: "Price in Egypt", value: "0 EGP a month + 3 EGP per order, or 2,000 EGP a month with no per-order fee" },
        { label: "Store payment methods", value: "Cash on delivery, InstaPay or wallet transfer, and cards via Paymob or Kashier" },
        { label: "Shipping", value: "With the courier the merchant chooses, priced per governorate and area" },
        { label: "Store management", value: "Web dashboard and an Android app on Google Play" },
        { label: "Language and support", value: "Arabic and English, with Arabic support on WhatsApp" },
      ],
      updated: "Last updated: November 2026",
    },
    features: {
      kicker: "Everything you need",
      title: "Simple tools that make your store sell",
      lead: "Running your business on your own? These are the tools you'll use every day.",
      items: [
        { title: "Products and stock", text: "Upload photos, prices, sizes and colours, with a photo per colour, or import up to 500 products from an Excel file." },
        { title: "Orders", text: "Every order with its status and next-step button, call and WhatsApp buttons, a PDF invoice, and Excel export." },
        { title: "Payment", text: "Cash on delivery, InstaPay or wallet transfer with a screenshot, and cards through your own Paymob or Kashier account." },
        { title: "Shipping", text: "Group governorates into delivery zones with a price each, and show a free-shipping progress bar in the cart." },
        { title: "Offers and coupons", text: "Discount codes, quantity offers such as buy 2 and save 10%, and scheduled sale prices." },
        { title: "Facebook and TikTok ads", text: "Meta Pixel with the Conversions API, TikTok Pixel, Google Analytics, and a product catalog for Meta, TikTok and Google." },
        { title: "Landing pages and Order now", text: "Make a landing page for your product with its offers and order form, and shoppers also get Order now on the product page. The light store opens inside Facebook and TikTok browsers, even on older phones." },
        { title: "Abandoned checkouts", text: "See who typed a number and left, message them on WhatsApp with a ready text, and turn them into an order." },
        { title: "Statistics and profit", text: "Sales and profit after cost, the source of every order and visit, and your real delivery rate." },
      ],
      more: "All solutions in detail",
    },
    templates: {
      kicker: "Store design",
      title: "17 ready templates by kind of store, and change the look whenever you like",
      lead: "Templates for fashion, jewellery, electronics, sweets, groceries and more. Open any template's example store, and preview your own store in it before you use it. Your products and words stay as they are.",
      items: [
        { key: "lamsa", name: "Lamsa", kind: "Women's fashion" },
        { key: "dibaj", name: "Dibaj", kind: "Abayas and modest fashion" },
        { key: "volt", name: "Volt", kind: "Electronics" },
        { key: "maison", name: "Maison", kind: "Perfume and incense" },
        { key: "sukkar", name: "Sukkar", kind: "Sweets and bakery" },
        { key: "sayegh", name: "Sayegh", kind: "Gold and jewellery" },
        { key: "sanaa", name: "Sanaa", kind: "Gifts and handmade" },
        { key: "hyper", name: "Hyper", kind: "Offers and general goods" },
        { key: "malaab", name: "Malaab", kind: "Sports wear and equipment" },
        { key: "baqala", name: "Baqala", kind: "Groceries" },
        { key: "warraq", name: "Warraq", kind: "Books and stationery" },
        { key: "nadara", name: "Nadara", kind: "Skin care" },
        { key: "maamal", name: "Maamal", kind: "Beauty and makeup" },
        { key: "sighar", name: "Sighar", kind: "Kids and toys" },
        { key: "rukn", name: "Rukn", kind: "Furniture and decor" },
        { key: "trend", name: "Trend", kind: "Streetwear" },
        { key: "classic", name: "Classic", kind: "Home and decor" },
      ],
      alt: (name, kind) => `The ${name} template for a ${kind.toLowerCase()} store on Matgarko, on a phone`,
      open: (name) => `Open the ${name} template's example store in a new page`,
      examples: [
        { key: "khatwa", kind: "Shoes", template: "Dibaj" },
        { key: "shanta", kind: "Bags and wallets", template: "Maison" },
        { key: "bunn", kind: "Coffee", template: "Sukkar" },
        { key: "athar", kind: "Glasses and watches", template: "Sayegh" },
        { key: "market", kind: "Fruit and vegetables", template: "Baqala" },
        { key: "natural", kind: "Honey and nuts", template: "Sanaa" },
      ],
      exampleOf: (template) => `${template} template`,
      exampleAlt: (template, kind) => `A ${kind.toLowerCase()} store in the ${template} template on Matgarko, on a phone`,
      openExample: (template, kind) => `Open the ${kind.toLowerCase()} example store in the ${template} template in a new page`,
      aiTitle: "Design my store",
      aiText: "Write what you sell and the look you like, and it suggests a complete look for your store that you preview before using.",
      aiBadge: "AI",
      note: "Each picture is a demo store in that template. Tap it to open the store.",
      more: "See all 17 templates",
    },
    steps: {
      kicker: "How it works",
      title: "Launch your store in 3 steps",
      lead: "No technical experience and no waiting.",
      items: [
        { title: "Sign up and pick a store name", text: "Your account and store link in a minute." },
        { title: "Add your products", text: "Photos, prices, and categories from the dashboard." },
        { title: "Receive your first order", text: "Share your store link with customers and start managing orders." },
      ],
      cta: "See the full guide",
    },
    pricing: {
      kicker: "Pricing",
      title: "Start free, pay when you sell",
      lead: "The same store tools on every plan. Choose your monthly fee and per-order fee, all in EGP.",
      monthly: "per month",
      perOrder: "per order",
      noPerOrderFee: "no per-order fee",
      fakeFree: "and fake orders are free",
      welcome: "First 20 orders on us",
      popular: "Best way to start",
      included: "Every plan includes",
      compare: "Compare plans in detail",
      note: "A flat fee per order whatever its value. Fake orders are free, and a WhatsApp order you record yourself costs 1 EGP.",
    },
    shield: {
      kicker: "Fake-order shield",
      title: "Spot a fake order before you ship it",
      lead: "Every order is checked the moment it is placed, and a warning shows next to it before you confirm. A fake order you cancel costs you nothing.",
      points: [
        "“Repeated number”: the same number has another open order from the last 24 hours.",
        "“Many orders”: 3 orders from one number in a day, or 6 from one connection in an hour.",
        "“Refused before”: this number refused a delivery before.",
        "Block any number in one tap so it can no longer order from your store.",
      ],
      orders: [
        { number: "#1048", place: "Nasr City", amount: "450 EGP" },
        { number: "#1049", place: "Nasr City", amount: "450 EGP", flag: "Repeated number", tone: "warn" },
        { number: "#1050", place: "Giza", amount: "780 EGP", flag: "Refused before", tone: "danger" },
        { number: "#1051", place: "Alexandria", amount: "320 EGP" },
      ],
      listTitle: "Today's orders",
      free: "A flagged order you cancel = 0 EGP",
    },
    versus: {
      kicker: "Before you choose",
      title: "Compare with EasyOrders yourself",
      lead: "The same pay-per-order idea, but fake orders are free and the big plan costs about a third of theirs.",
      us: "Matgarko",
      them: "EasyOrders",
      rows: [
        { label: "Canceled fake order", us: "Free", them: "Billed" },
        { label: "Plan with no per-order fee", us: "2,000 EGP a month", them: "$100 (about 5,600 EGP)" },
        { label: "Currency", us: "Egyptian pound", them: "US dollar" },
      ],
      note: "EasyOrders prices from their pricing page on 7 November 2026, at 56 EGP to the dollar.",
      link: "Full comparison",
    },
    faq: {
      kicker: "Answers before you start",
      title: "Frequently asked questions",
      lead: "Quick answers before you start.",
      more: "Have another question? Message us on WhatsApp",
      all: "Compare platforms",
    },
    cta: {
      title: "Your store link is waiting",
      lead: "Reserve it now, set up your store, and start receiving orders from customers in Egypt.",
      linkLabel: "Your store link",
      primary: "Create your store free",
      secondary: "Message us on WhatsApp",
    },
    sticky: {
      text: "No monthly fee · first 20 orders on us",
      cta: "Create your store",
    },
  },
};
