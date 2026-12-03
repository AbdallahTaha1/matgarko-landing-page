import type { AppLanguage } from "@/lib/i18n";

/** A picture of the product from a demo store, in /public/landing-pages: a phone screen unless a height says otherwise. */
export type Shot = { file: string; alt: string; title?: string; note?: string; height?: number };

type Text = { title: string; text: string };

export type LandingPagesContent = {
  /** The home page's section. */
  home: { kicker: string; title: string; lead: string; points: string[]; free: string; link: string; shots: Shot[] };
  hero: { kicker: string; title: string; lead: string; cta: string; guide: string; free: string; shots: Shot[] };
  ready: { title: string; lead: string; shots: Shot[]; othersTitle: string; others: Text[] };
  steps: { title: string; lead: string; items: Array<Text & { shot: Shot }> };
  shopper: { title: string; lead: string; points: string[]; shots: Shot[] };
  parts: { title: string; lead: string; items: string[]; look: Text; shots: Shot[]; desktopAlt: string; desktopNote: string };
  safe: { title: string; items: Text[] };
  results: { title: string; lead: string; points: string[]; shot: Shot; note: string };
  faq: { title: string; items: Array<{ question: string; answer: string }> };
  /** Under the demo pictures: whose they are. */
  demo: string;
};

export const landingPagesContent: Record<AppLanguage, LandingPagesContent> = {
  ar: {
    home: {
      kicker: "صفحات الهبوط",
      title: "اعمل صفحة هبوط لمنتجك، وحط رابطها في إعلانك",
      lead: "اختار المنتج وجاوب على كام سؤال، وتطلعلك صفحة كاملة بصوره وسعره وعروضه ونموذج الطلب. غيّر فيها اللي تحبه وانشرها.",
      points: [
        "3 صفحات جاهزة تتملي من منتجك، أو ارفع صورك المصممة ونحط تحتها نموذج الطلب.",
        "عروض القطع جوه الصفحة، والعميل يختار لون ومقاس كل قطعة.",
        "اضغط على أي جزء في الصفحة وغيّره، من الموبايل أو الكمبيوتر.",
        "رابط لكل إعلان، وتعرف كل صفحة جابت كام زيارة وكام طلب.",
      ],
      free: "مجانية في كل الباقات",
      link: "شوف صفحات الهبوط",
      shots: [
        { file: "tee", title: "صفحة جاهزة", alt: "صفحة هبوط لتيشرت على الموبايل: صورة كبيرة والسعر وزر اطلب الآن" },
        { file: "pieces", title: "عرض، واختيار كل قطعة", alt: "عروض القطع داخل صفحة الهبوط، والعميل يختار لون ومقاس القطعة الثانية" },
        { file: "tapped", title: "اضغط على أي جزء وغيّره", alt: "محرر صفحة الهبوط على الموبايل: الغلاف محدد وفوقه زر تعديل" },
      ],
    },
    hero: {
      kicker: "صفحات الهبوط",
      title: "صفحة هبوط لمنتجك في دقايق، من غير مصمم",
      lead: "اختار منتج من متجرك وجاوب على كام سؤال، وتطلعلك صفحة كاملة فيها صوره وسعره وعروضه ونموذج الطلب. حط رابطها في إعلان فيسبوك أو تيك توك، والعميل يطلب من نفس الصفحة.",
      cta: "أنشئ متجرك مجاناً",
      guide: "شوف الشرح بالصور",
      free: "مجانية في كل الباقات، وبتعملها من الموبايل أو الكمبيوتر.",
      shots: [
        { file: "tee", alt: "صفحة هبوط لتيشرت كما يراها العميل على الموبايل" },
        { file: "tapped", alt: "نفس الصفحة في المحرر والتاجر يعدّل الغلاف" },
      ],
    },
    ready: {
      title: "3 صفحات جاهزة تتملي من منتجك",
      lead: "صور المنتج وسعره وعروضه بتدخل لوحدها. وبنرشحلك الصفحة اللي تناسبه، وتقدر تختار غيرها.",
      shots: [
        { file: "tee", title: "ملابس", note: "صورة كبيرة، مميزات، مقاسات", alt: "صفحة «ملابس»: تيشرت بصورة كبيرة والسعر وزر الطلب" },
        { file: "coffee", title: "منتج بعرض", note: "الصور والعروض في الأول", alt: "صفحة «منتج بعرض»: كيس بن بصوره وسعره وخصمه" },
        { file: "boot", title: "داكنة", note: "خلفية غامقة تبرز المنتج", alt: "صفحة «داكنة»: بوت جلد على خلفية غامقة وزر الطلب" },
      ],
      othersTitle: "أو ابدأ بطريقة تانية",
      others: [
        { title: "من صورك المصممة", text: "عندك صور صفحة من مصمم، حتى لو طويلة؟ ارفعها بالترتيب، ونحط تحتها العروض ونموذج الطلب." },
        { title: "نسخة من صفحة عندك", text: "لإعلان تاني أو لمنتج تاني، من غير ما تبدأ من الأول." },
        { title: "صفحة فاضية", text: "صور المنتج ونموذج الطلب بس، وتضيف إنت اللي تحبه." },
      ],
    },
    steps: {
      title: "من المنتج لحد رابط الإعلان في 4 خطوات",
      lead: "مش محتاج تكتب كلام كتير ولا تعرف تصميم.",
      items: [
        { title: "اختار المنتج والشكل", text: "الصفحة بتعرض صور المنتج وسعره وعروضه زي ما هي في متجرك.", shot: { file: "ways", alt: "شاشة صفحة هبوط جديدة: المنتج مختار والصفحات الجاهزة الثلاث" } },
        { title: "جاوب على أسئلة سريعة", text: "مميزات المنتج، التوصيل في كام يوم، المعاينة والاستبدال. واللي تسيبه فاضي مش بيظهر.", shot: { file: "questions", alt: "شاشة الأسئلة السريعة: مميزات جاهزة يختار منها التاجر" } },
        { title: "غيّر اللي تحبه", text: "دي صفحتك نفسها. اضغط على أي جزء فيها: عدّله، حرّكه، اخفيه أو امسحه.", shot: { file: "tapped", alt: "محرر الصفحة على الموبايل وفوق الغلاف أزرار التعديل والتحريك والإخفاء والحذف" } },
        { title: "انشر وانسخ الرابط", text: "رابط لكل مكان: فيسبوك، إنستجرام، تيك توك وواتساب. ولو حاجة ناقصة قبل ما تعلن بنقولك عليها.", shot: { file: "publish", alt: "شاشة «تم نشر صفحتك»: رابط لكل مكان وقائمة «قبل أن تعلن»" } },
      ],
    },
    shopper: {
      title: "العميل بيطلب من نفس الصفحة",
      lead: "من غير سلة ومن غير ما يعمل حساب.",
      points: [
        "كروت عروض واضحة: قطعة، قطعتين أو 3، ومكتوب على كل عرض بيوفّر كام.",
        "يختار لون ومقاس كل قطعة لوحدها.",
        "يكتب اسمه ورقمه وعنوانه، ويشوف الإجمالي قبل ما يأكد.",
        "زر «اطلب الآن» فاضل قدامه تحت الشاشة لحد ما يوصل للنموذج.",
        "كتب رقمه وماكملش؟ تلاقيه في «طلبات لم تكتمل» وتكلّمه على واتساب.",
      ],
      shots: [
        { file: "pieces", title: "العروض وكل قطعة", alt: "كارت عرض القطعتين: القطعة الأولى مختارة والعميل يختار الثانية" },
        { file: "form", title: "نموذج الطلب", alt: "نموذج الطلب داخل الصفحة: الاسم والموبايل والمحافظة والعنوان وملخص السعر" },
      ],
    },
    parts: {
      title: "16 جزء تركّب منهم صفحتك",
      lead: "ضيف اللي محتاجه، رتّبه، واختار شكله.",
      items: [
        "الغلاف", "صور المنتج", "العروض ونموذج الطلب", "زر الطلب", "الوصف والمواصفات", "المميزات", "صورة وكلام", "صورة كاملة",
        "جدول المقاسات", "شريط الثقة", "آراء العملاء", "أسئلة وأجوبة", "عداد لنهاية عرضك", "شريط أعلى الصفحة", "عنوان ونص", "منتجات مشابهة",
      ],
      look: { title: "شكل لكل صفحة لوحدها", text: "اختار للصفحة قالب ولون وخط، وشكل متجرك يفضل زي ما هو." },
      shots: [
        { file: "add", title: "إضافة جزء", alt: "شاشة إضافة جزء: المميزات وصورة وكلام وصورة كاملة وجدول المقاسات" },
        { file: "look", title: "شكل الصفحة", alt: "شاشة شكل الصفحة: قوالب جاهزة وألوان" },
      ],
      desktopAlt: "محرر صفحة الهبوط على الكمبيوتر: أجزاء الصفحة، ومعاينة الموبايل في النص، ونموذج تعديل الغلاف",
      desktopNote: "نفس المحرر على الكمبيوتر: الأجزاء، وصفحتك، وكل اللي بتعدّله قدامك.",
    },
    safe: {
      title: "عدّل وإنت مطمن",
      items: [
        { title: "مسودة لحد ما تنشر", text: "العميل مش بيشوف أي تعديل قبل ما تضغط «نشر»." },
        { title: "تراجع ونسخ قديمة", text: "زر تراجع، وآخر 10 نسخ نشرتها ترجع لأي واحدة منهم." },
        { title: "وقّفها في أي وقت", text: "وقّف الصفحة، أو غيّر اسمها ورابطها، أو امسحها." },
      ],
    },
    results: {
      title: "اعرف كل صفحة جابت كام طلب",
      lead: "لكل صفحة نتيجتها في آخر 30 يوم.",
      points: [
        "كام واحد فتح الصفحة، وكام كتب رقمه، وكام طلب.",
        "جم منين: فيسبوك، إنستجرام، تيك توك أو واتساب، وكل مكان جاب كام طلب.",
        "مبيعات الصفحة من غير الطلبات الملغاة والمرتجعة.",
        "كل طلب مكتوب فيه جه من أنهي صفحة.",
      ],
      shot: { file: "results", height: 1114, alt: "نتيجة صفحة هبوط: الطلبات ونسبة من طلبوا والمبيعات، وأين يتوقف العميل، ومن أين جاء" },
      note: "أرقام للتوضيح من متجر تجريبي.",
    },
    faq: {
      title: "أسئلة عن صفحات الهبوط",
      items: [
        { question: "إيه الفرق بين صفحة الهبوط وصفحة المنتج؟", answer: "صفحة المنتج جزء من متجرك وبتفضل زي ما هي. صفحة الهبوط صفحة لوحدها لمنتج واحد، بتعملها لما تحب تعلن عنه، وفيها كل اللي العميل محتاجه عشان يطلب من غير ما يلف في المتجر." },
        { question: "صفحات الهبوط بكام؟", answer: "مجانية في كل الباقات. والطلب اللي ييجي منها بيتحسب زي أي طلب تاني في متجرك." },
        { question: "محتاج مصمم أو مبرمج؟", answer: "لا. الصفحة بتتملي من منتجك، وبتعدّلها بالضغط على أي جزء فيها. ولو عندك صور مصممة ارفعها، ونحط تحتها العروض ونموذج الطلب." },
        { question: "أقدر أعمل كام صفحة؟", answer: "لحد 50 صفحة في المتجر، وممكن تعمل أكتر من صفحة لنفس المنتج، مثلاً صفحة لكل إعلان." },
        { question: "بيكسل فيسبوك وتيك توك بيشتغل عليها؟", answer: "أيوه. البيكسل اللي رابطه بمتجرك بيشتغل على صفحات الهبوط كمان، وبيعرف مين شاف المنتج ومين بدأ الطلب ومين طلب." },
        { question: "بتظهر في بحث جوجل؟", answer: "لا، دي صفحات للإعلانات. في جوجل بتظهر صفحة المنتج نفسها، عشان الصفحتين ما ينافسوش بعض." },
        { question: "أقدر أعملها من تطبيق أندرويد؟", answer: "بتعملها من لوحة التحكم على متصفح الموبايل أو الكمبيوتر. وفي تطبيق متجركو لسه مش موجودة." },
      ],
    },
    demo: "الصور من متجر تجريبي.",
  },
  en: {
    home: {
      kicker: "Landing pages",
      title: "Make a landing page for your product, and put its link in your ad",
      lead: "Choose the product, answer a few questions, and you get a whole page with its photos, price, offers and order form. Change what you like and publish it.",
      points: [
        "3 ready pages filled from your product, or upload your own designed pictures and we add the order form under them.",
        "Quantity offers on the page, with a color and size for each piece.",
        "Tap any part of the page to change it, on a phone or a computer.",
        "A link for each ad, and how many visits and orders each page brought.",
      ],
      free: "Free on every plan",
      link: "See landing pages",
      shots: [
        { file: "tee", title: "A ready page", alt: "A T-shirt landing page on a phone: a large photo, the price and an Order now button" },
        { file: "pieces", title: "An offer, piece by piece", alt: "Quantity offers on the landing page, where the shopper chooses the second piece's color and size" },
        { file: "tapped", title: "Tap any part to change it", alt: "The landing page editor on a phone: the cover is selected, with an Edit button" },
      ],
    },
    hero: {
      kicker: "Landing pages",
      title: "A landing page for your product in minutes, without a designer",
      lead: "Choose a product from your store, answer a few questions, and you get a whole page with its photos, price, offers and order form. Put its link in a Facebook or TikTok ad, and shoppers order on the page itself.",
      cta: "Start your store free",
      guide: "See pricing",
      free: "Free on every plan, made on a phone or a computer.",
      shots: [
        { file: "tee", alt: "A T-shirt landing page as a shopper sees it on a phone" },
        { file: "tapped", alt: "The same page in the editor while the merchant changes the cover" },
      ],
    },
    ready: {
      title: "3 ready pages filled from your product",
      lead: "Its photos, price and offers come in by themselves. We suggest the page that suits it, and you can choose another.",
      shots: [
        { file: "tee", title: "Clothes", note: "Large photo, benefits, sizes", alt: "The Clothes page: a T-shirt with a large photo, its price and the order button" },
        { file: "coffee", title: "Product with an offer", note: "Photos and offers first", alt: "The Product with an offer page: a coffee bag with its photos, price and discount" },
        { file: "boot", title: "Dark", note: "A dark background for the product", alt: "The Dark page: a leather boot on a dark background with the order button" },
      ],
      othersTitle: "Or start another way",
      others: [
        { title: "From your designed pictures", text: "Have page pictures from a designer, however long? Upload them in order, and we add the offers and the order form under them." },
        { title: "A copy of a page of yours", text: "For another ad or another product, without starting over." },
        { title: "A blank page", text: "Just the product's photos and the order form. You add the rest." },
      ],
    },
    steps: {
      title: "From the product to the ad link in 4 steps",
      lead: "No long writing and no design skills needed.",
      items: [
        { title: "Choose the product and the page", text: "The page shows the product's photos, price and offers as they are in your store.", shot: { file: "ways", alt: "The new landing page screen: the product is chosen, with the three ready pages" } },
        { title: "Answer quick questions", text: "What is good about it, delivery days, checking before paying and exchange. What you leave empty doesn't show.", shot: { file: "questions", alt: "The quick questions screen: ready benefits to choose from" } },
        { title: "Change what you like", text: "This is your page itself. Tap any part: edit it, move it, hide it or delete it.", shot: { file: "tapped", alt: "The page editor on a phone with edit, move, hide and delete buttons over the cover" } },
        { title: "Publish and copy the link", text: "A link for each place: Facebook, Instagram, TikTok and WhatsApp. If something is missing before you advertise, we tell you.", shot: { file: "publish", alt: "The page is live screen: a link for each place and a list of what to check before advertising" } },
      ],
    },
    shopper: {
      title: "Shoppers order on the page itself",
      lead: "No cart and no account.",
      points: [
        "Clear offer cards: one piece, two or three, each saying how much it saves.",
        "A color and size for each piece.",
        "They write their name, number and address, and see the total before confirming.",
        "An Order now button stays at the bottom of the screen until the form.",
        "Wrote a number and didn't finish? You find them in unfinished orders and message them on WhatsApp.",
      ],
      shots: [
        { file: "pieces", title: "Offers and pieces", alt: "The two-piece offer card: the first piece is chosen and the shopper is choosing the second" },
        { file: "form", title: "The order form", alt: "The order form on the page: name, phone, governorate, address and the price summary" },
      ],
    },
    parts: {
      title: "16 parts to build your page from",
      lead: "Add what you need, put it in order and choose its shape.",
      items: [
        "Cover", "Product photos", "Offers and order form", "Order button", "Description and specs", "Benefits", "Picture and words", "Full picture",
        "Size chart", "Trust bar", "Customer reviews", "Questions and answers", "Countdown to your offer's end", "Top strip", "Title and text", "Similar products",
      ],
      look: { title: "A look for each page", text: "Choose a template, a color and a font for the page. Your store's look stays as it is." },
      shots: [
        { file: "add", title: "Add a part", alt: "The add a part screen: benefits, picture and words, full picture and size chart" },
        { file: "look", title: "The page's look", alt: "The page look screen: ready templates and colors" },
      ],
      desktopAlt: "The landing page editor on a computer: the page's parts, the phone preview in the middle and the cover's form",
      desktopNote: "The same editor on a computer: the parts, your page and what you are changing, side by side.",
    },
    safe: {
      title: "Edit without worry",
      items: [
        { title: "A draft until you publish", text: "Shoppers see no change before you press Publish." },
        { title: "Undo and older versions", text: "An undo button, and the last 10 published versions to go back to." },
        { title: "Stop it at any time", text: "Stop the page, change its name and link, or delete it." },
      ],
    },
    results: {
      title: "Know how many orders each page brought",
      lead: "Every page has its results for the last 30 days.",
      points: [
        "How many opened it, wrote their number and ordered.",
        "Where they came from: Facebook, Instagram, TikTok or WhatsApp, and the orders from each.",
        "The page's sales, without canceled and returned orders.",
        "Each order says which page it came from.",
      ],
      shot: { file: "results", height: 1114, alt: "A landing page's results: orders, the share who ordered and sales, where customers stop and where they came from" },
      note: "Example numbers from a demo store.",
    },
    faq: {
      title: "Questions about landing pages",
      items: [
        { question: "What is the difference between a landing page and a product page?", answer: "The product page is part of your store and stays as it is. A landing page is a page of its own for one product. You make it when you want to advertise the product, and it holds what a shopper needs to order without moving around the store." },
        { question: "How much do landing pages cost?", answer: "They are free on every plan. An order placed on one counts like any other order in your store." },
        { question: "Do I need a designer or a developer?", answer: "No. The page is filled from your product, and you edit it by tapping any part of it. If you have designed pictures, upload them and we add the offers and the order form under them." },
        { question: "How many pages can I make?", answer: "Up to 50 pages in a store. You can make several for the same product, for example one for each ad." },
        { question: "Do the Facebook and TikTok pixels work on them?", answer: "Yes. The pixel connected to your store works on landing pages too, and records who viewed the product, who started the order and who ordered." },
        { question: "Do they show in Google search?", answer: "No, they are for ads. Google shows the product page itself, so the two pages don't compete." },
        { question: "Can I make them in the Android app?", answer: "You make them in the dashboard, in a phone or computer browser. They are not in the Matgarko app yet." },
      ],
    },
    demo: "The pictures are from a demo store.",
  },
};
