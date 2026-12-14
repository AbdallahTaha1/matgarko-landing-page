// The tutorial videos on Matgarko's YouTube channel, each shown on the guide that explains the same
// thing. The poster is ours (public/learn), so nothing is asked of YouTube until the visitor presses play.

export type LearnVideo = {
  /** YouTube's id. */
  id: string;
  guide: string;
  title: string;
  description: string;
  seconds: number;
  /** When it went public on YouTube. */
  uploaded: string;
  poster: string;
};

export const learnVideos: LearnVideo[] = [
  {
    id: "of6ddocqSzk",
    guide: "start-here",
    title: "متجركو في دقيقتين: إزاي تبيع أونلاين من موبايلك",
    description: "من فتح المتجر لحد أول طلب: المنتجات والشكل والشحن والدفع ومتابعة الطلبات من الموبايل.",
    seconds: 60,
    uploaded: "2026-12-10T21:00:00+02:00",
    poster: "/learn/video-two-minutes.webp",
  },
  {
    id: "CFtdQBq93FU",
    guide: "start-here",
    title: "الدفع عند الاستلام ورسومه في متجرك",
    description: "إزاي تظبط رسوم الدفع عند الاستلام بمبلغ ثابت أو نسبة، والعميل يشوفها محسوبة في الإجمالي.",
    seconds: 53,
    uploaded: "2026-12-07T21:00:00+02:00",
    poster: "/learn/video-payment.webp",
  },
  {
    id: "k9Gg0ZGAOUo",
    guide: "add-product",
    title: "إزاي تضيف أول منتج في متجرك من موبايلك",
    description: "صورة المنتج والاسم والسعر والكمية، وبعدها تشوفه زي ما عميلك هيشوفه.",
    seconds: 64,
    uploaded: "2026-12-04T21:00:00+02:00",
    poster: "/learn/video-first-product.webp",
  },
  {
    id: "cyGPq-gcMnE",
    guide: "add-product",
    title: "إزاي تضيف مقاسات وألوان لمنتجك",
    description: "المقاسات والألوان وكمية كل صنف وسعره، وصورة لكل لون تتغيّر لما العميل يختاره.",
    seconds: 71,
    uploaded: "2026-12-05T21:00:00+02:00",
    poster: "/learn/video-sizes-colours.webp",
  },
  {
    id: "4bePeusvjEU",
    guide: "manage-orders",
    title: "جالك أول طلب؟ إزاي توصّله لعميلك",
    description: "تأكيد الطلب برسالة واتساب جاهزة، وتغيير حالته لحد ما العميل يستلم ويدفع.",
    seconds: 47,
    uploaded: "2026-12-09T21:00:00+02:00",
    poster: "/learn/video-first-order.webp",
  },
  {
    id: "x9iOQtNOQCU",
    guide: "shipping",
    title: "إزاي تحدد سعر الشحن لكل محافظة",
    description: "سعر لكل محافظة من قالب جاهز، تعدّل أي سعر وتشيل المحافظة اللي مش بتوصّل لها.",
    seconds: 66,
    uploaded: "2026-12-06T21:00:00+02:00",
    poster: "/learn/video-shipping.webp",
  },
  {
    id: "ZAfp4EJCWLM",
    guide: "design-store",
    title: "إزاي تغيّر شكل متجرك بقالب جاهز",
    description: "تختار قالب يناسب نوع متجرك، وتغيّر ألوانه وخطوطه، وصورك ومنتجاتك تفضل زي ما هي.",
    seconds: 52,
    uploaded: "2026-12-08T21:00:00+02:00",
    poster: "/learn/video-look.webp",
  },
];

export const videosOfGuide = (slug: string) => learnVideos.filter((video) => video.guide === slug);
