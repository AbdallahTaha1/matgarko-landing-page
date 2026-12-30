import type { BlogArticle } from "./blog";
import { positioning } from "./positioning";
import { pricingSummary } from "./pricing";

export type EnglishPageSection = {
  title: string;
  text: string;
  items?: string[];
};

export type EnglishPageContent = {
  kicker: string;
  title: string;
  lead: string;
  primaryCta?: string;
  secondaryCta?: string;
  sections: EnglishPageSection[];
};

export type EnglishIndustryContent = {
  slug: string;
  label: string;
  title: string;
  lead: string;
  proof: string;
  features: EnglishPageSection[];
};

export type EnglishComparisonContent = {
  slug: string;
  competitor: string;
  title: string;
  lead: string;
  verdict: string;
  rows: Array<{
    factor: string;
    matgarko: string;
    competitor: string;
  }>;
  bestFor: string[];
  watchouts: string[];
};

export type EnglishSeoEntry = {
  title: string;
  description: string;
  keywords: string[];
  type?: "website" | "article";
  noindex?: boolean;
};

export const englishFaqs = [
  {
    question: "What is Matgarko and who is it for?",
    answer:
      `${positioning.en.description} Merchants prepare their products, manage orders, and market their stores to attract customers.`,
  },
  {
    question: "Can I download the Matgarko mobile app?",
    answer: positioning.en.appNotice,
  },
  {
    question: "Can I build the store myself?",
    answer:
      "Yes. Matgarko is made for merchants who want to launch without a developer. You choose the store name, add products, set delivery prices, then start receiving orders.",
  },
  {
    question: "Is Matgarko only for Egypt?",
    answer:
      "Matgarko is especially practical for Egypt and Arabic-speaking merchants because pricing is in EGP and the product is built around local selling workflows. English pages explain the platform for regional teams and international researchers.",
  },
  {
    question: "Do I need coding or hosting?",
    answer:
      "No. You do not need to buy hosting, install plugins, or manage servers. Matgarko gives you the storefront, dashboard, product tools, order management, and setup flow in one platform.",
  },
  {
    question: "How much does Matgarko cost? Is there a monthly fee?",
    answer:
      "Starter has no monthly fee or expiring trial: a flat 3 EGP per order, your first 20 orders on us, and fake orders free. Pro costs 2,000 EGP monthly with no per-order fee. Matgarko takes no share of your sales.",
  },
  {
    question: "Which payment methods can my Matgarko store accept?",
    answer:
      "Cash on delivery on every plan, InstaPay or mobile-wallet transfer with a screenshot the shopper uploads, and online card payments through your own Paymob or Kashier account. The money goes straight to you, and Matgarko takes no share of it. You also set delivery prices for each area so customers see the cost before ordering.",
  },
  {
    question: "Does Matgarko have ready store templates?",
    answer:
      "Yes. Matgarko has 17 ready templates by kind of store, each with an example store you can open, that you preview on your own store before using, a home page builder with more than 20 section types, and an AI designer that suggests a complete look from your description. Your products and words stay as they are when you change template.",
  },
  {
    question: "Can I make a landing page for a product I advertise?",
    answer:
      "Yes, free on every plan. Choose the product, answer a few questions, and you get a page with its photos, price, offers and order form. Change what you like, publish it with a link for each ad, and see how many visits and orders each page brought.",
  },
  {
    question: "Can I connect Meta Pixel to my store?",
    answer:
      "Yes. In your store design settings, add your Meta Pixel ID (or paste the whole pixel code) and a Conversions API token, plus Google Analytics and Google Search Console, without a developer. The store sends views, add-to-carts, checkouts, and purchases to your ads, and each purchase arrives from both the browser and the server without being counted twice.",
  },
  {
    question: "Can I bring my products from Excel or another platform?",
    answer:
      "Yes. From the web dashboard, upload an Excel file of up to 500 products with name, price, category, quantity, description, and cost, using the template you download from the same page. Photos, sizes, and colors are added after the import.",
  },
  {
    question: "Can I use my own domain, like mystore.com?",
    answer:
      "Yes, on every plan, for 30 EGP a month. In the dashboard, go to Add-ons, then Your own domain, add it, type your domain, add the two DNS records shown at your domain company, and press «Check now». Once it's ready, make it your store's address in one tap; your old link keeps redirecting to it. Our support team helps on WhatsApp if you need it.",
  },
  {
    question: "Are the core tools available on Starter?",
    answer:
      "Yes. Every plan includes product, stock and order management, coupons, shipping settings and WhatsApp support. Plans differ in monthly subscription and per-order fee.",
  },
];

export const englishSimplePages: Record<string, EnglishPageContent> = {
  solutions: {
    kicker: "Solutions",
    title: "Everything a small ecommerce team needs to run the store",
    lead:
      "Matgarko brings the storefront, product catalog, orders, customers, offers, and operating settings into one merchant-friendly platform.",
    primaryCta: "Start free",
    secondaryCta: "Payment and delivery",
    sections: [
      {
        title: "Launch the storefront",
        text:
          "Create a branded store that works on mobile and desktop. Add categories, product pages, policies, and contact details without waiting for a custom development cycle.",
        items: ["Mobile-ready storefront", "Category and product pages", "Editable brand details"],
      },
      {
        title: "Manage products and stock",
        text:
          "Keep product names, images, prices, sizes, colors, quantities, and descriptions organized, or import up to 500 products from an Excel file, so your team can sell with fewer manual mistakes.",
        items: ["Product catalog", "Excel product import", "Low-stock alerts", "Price and offer controls"],
      },
      {
        title: "Handle orders clearly",
        text:
          "Move from messages and spreadsheets to a structured order flow. Track customer details, order status, and order history from the dashboard, call the customer or send a ready-made WhatsApp confirmation, and print a PDF invoice.",
        items: ["Order tracking", "Customer records", "WhatsApp order confirmation", "PDF invoices and Excel export"],
      },
      {
        title: "Advertise and measure",
        text:
          "Make a landing page for the product you advertise, with its offers and order form on the page and a link for each ad. Connect Meta Pixel, the Conversions API, Google Analytics, and Google Search Console yourself. Store statistics show sales, profit after cost, visit sources, best sellers, and searches.",
        items: ["Landing pages with an order form", "Meta Pixel and Conversions API", "Google Analytics and Search Console", "Sales, profit, and visit sources"],
      },
      {
        title: "Design the store shoppers see",
        text:
          "Arrange your home page from more than 20 section types, including sliders, countdown offers, and testimonials. Shoppers get Arabic search that handles spelling variants, filters, a wishlist, recently viewed products, complementary products, and Google sign-in.",
        items: ["Home page builder", "Arabic search and filters", "Wishlist and Google sign-in"],
      },
      {
        title: "Grow without rebuilding",
        text:
          "Start with the essentials, then move to Pro, with no per-order fee, as your business grows. Connect your own domain yourself in minutes on any plan, for 30 EGP a month, and our support team helps on WhatsApp if you need it.",
        items: ["Plans for different stages", "Your own domain, self-serve, for 30 EGP a month", "Support for growing catalogs"],
      },
    ],
  },
  integrations: {
    kicker: "Payment and shipping",
    title: "Set clear payment and delivery details",
    lead:
      "Take orders by cash on delivery, InstaPay transfer, or card through your own Paymob or Kashier account, make delivery costs clear to your customers, and connect Meta Pixel, TikTok Pixel, Google Analytics, and WhatsApp to your store.",
    primaryCta: "Create your store",
    secondaryCta: "Compare plans",
    sections: [
      {
        title: "Payment",
        text:
          "Shoppers pick how to pay as they order, and the money goes to your own account. Matgarko takes no share of it.",
        items: ["Cash on delivery", "InstaPay or wallet transfer with a screenshot", "Cards through your Paymob or Kashier account", "Collection fee, minimum and maximum order"],
      },
      {
        title: "Shipping zones and fees",
        text:
          "Group governorates into delivery zones with a price each, so customers know the cost before placing the order. Matgarko does not deliver: you ship with your own courier.",
        items: ["Delivery zones with a price each", "A ready template for Egypt's governorates", "Free shipping above a minimum order", "A free-shipping progress bar in the cart"],
      },
      {
        title: "Marketing and analytics readiness",
        text:
          "Connect your accounts from “Pixel and analytics” without a developer. Views, add-to-carts, checkouts, and purchases reach your ads from the browser and from the server, and store statistics show which sources bring visits and orders.",
        items: ["Meta Pixel and Conversions API", "TikTok Pixel", "Google Analytics and Search Console", "Product catalog for Meta, TikTok and Google"],
      },
      {
        title: "WhatsApp",
        text:
          "Make it easy for customers to reach you, and confirm each order with a ready-made message you send from your own WhatsApp.",
        items: ["Floating WhatsApp button", "Ready-made order confirmation", "One-tap call to the customer", "Facebook, Instagram, and TikTok links"],
      },
      {
        title: "Local support context",
        text:
          "The platform is built for merchants who operate in Arabic-first markets and need practical setup help, not a generic global tool that assumes a technical team.",
      },
    ],
  },
  themes: {
    kicker: "Store design",
    title: "17 ready store templates by kind of store, in your colors and logo",
    lead:
      "Pick a template that suits what you sell, open its example store, and preview your own store in it before you use it, or write what you sell and the AI designer suggests a complete look. Every template is built and tested for phones, where most of your shoppers buy, and your products and words stay as they are when you change template.",
    primaryCta: "Start your store",
    secondaryCta: "See pricing",
    sections: [
      {
        title: "17 templates and an AI designer",
        text:
          "Templates for fashion, shoes, bags, jewellery, perfume, skin care, kids, electronics, sweets, coffee, groceries, furniture, gifts, books and sports. Each changes the header, headings, product cards and home sections, and has an example store you can open. “Design my store” takes a short description of what you sell and proposes a full look you preview first.",
        items: ["Fashion", "Shoes and bags", "Jewellery", "Perfume", "Skin care", "Kids", "Electronics", "Sweets and coffee", "Groceries", "Furniture", "Gifts and handmade", "Books", "Sports"],
      },
      {
        title: "Ready colors for your business",
        text:
          "Pick from 42 color palettes grouped into 7 kinds of business, and see the result in a live preview before you save.",
        items: ["General", "Fashion", "Electronics", "Beauty & care", "Food & drinks", "Kids & toys", "Home & decor"],
      },
      {
        title: "Your brand on every page",
        text:
          "Add your logo and product photos in square or portrait shape, choose a store font and a headings font, the header and footer style, and the button shape, so the store feels like your own.",
        items: ["Logo and photos", "Fonts", "Header and footer", "Button shape"],
      },
      {
        title: "A home page you arrange",
        text:
          "Build your home page from more than 20 section types: sliders, offers, categories, products, customer reviews, and questions, each with its own background tone. Save the look and go back to any earlier version in one tap.",
      },
      {
        title: "For advanced users",
        text:
          "Add custom CSS, or a section of your own in HTML and CSS on the home page. The checkout page is never affected.",
      },
    ],
  },
  "getting-started": {
    kicker: "Getting started",
    title: "From store idea to first order in a clear launch path",
    lead:
      "Use this practical sequence to prepare your store, publish products, and avoid the common mistakes that slow down new ecommerce projects.",
    primaryCta: "Start your store",
    secondaryCta: "Read the launch guide",
    sections: [
      {
        title: "1. Define what you sell",
        text:
          "Start with a focused product list, clear pricing, and a simple promise. A tight first catalog is easier to manage and market than hundreds of untested products.",
        items: ["Choose the first product group", "Prepare prices and stock", "Write customer-friendly descriptions"],
      },
      {
        title: "2. Build the store structure",
        text:
          "Create the store, add categories, upload product images, set the brand basics, and write the checkout information customers need before ordering.",
      },
      {
        title: "3. Configure operations",
        text:
          "Set delivery areas, shipping fees, contact channels, and order handling rules before you start sending traffic. Customers pay on delivery.",
      },
      {
        title: "4. Launch and improve",
        text:
          "Publish, test the order flow, share the store link, then improve based on real customer questions and actual order data.",
      },
    ],
  },
  about: {
    kicker: "About Matgarko",
    title: "A practical ecommerce platform for merchants who want to sell online sooner",
    lead:
      "Matgarko exists to make ecommerce more accessible for Arabic-speaking merchants, especially businesses that cannot afford months of custom development before testing demand.",
    primaryCta: "Start free",
    secondaryCta: "Contact us",
    sections: [
      {
        title: "Why we exist",
        text:
          "Many small businesses already sell through social channels, but orders, product details, payments, and delivery conversations quickly become difficult to manage. Matgarko gives them a more structured store without a heavy technical burden.",
      },
      {
        title: "Who we serve",
        text:
          "We focus on merchants, founders, restaurants, product brands, and small teams that need a clear store, practical pricing, Arabic-first workflows, and a path to grow.",
      },
      {
        title: "How we think",
        text:
          "Good ecommerce software should reduce operational stress. The store should be clear for customers, manageable for the seller, and affordable enough to test before scaling.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Talk to Matgarko before you launch or migrate your store",
    lead:
      "Ask about pricing, setup, store categories, migration from another platform, or the best way to start selling online with a simple first catalog.",
    primaryCta: "Message on WhatsApp",
    secondaryCta: "Email support",
    sections: [
      {
        title: "WhatsApp",
        text:
          "Use WhatsApp for fast questions about creating a store, choosing a plan, or understanding whether Matgarko fits your business.",
        items: ["+20 108 031 2538", "Best for setup and plan questions"],
      },
      {
        title: "Email",
        text:
          "Send details about your store, products, current platform, or launch timeline if you need a more complete reply.",
        items: ["support@matgarko.com"],
      },
      {
        title: "Location context",
        text:
          "Matgarko is built with Egyptian and Arabic-commerce workflows in mind, with English content available for regional teams and partners.",
      },
    ],
  },
  terms: {
    kicker: "Terms",
    title: "Terms and conditions for using Matgarko",
    lead:
      "This English page summarizes the meaning of the Arabic terms in clear language for English readers. The service is provided for merchants who create and operate their own online stores.",
    sections: [
      {
        title: "Use of the platform",
        text:
          "Merchants are responsible for the products, prices, descriptions, policies, customer communication, delivery commitments, and legal compliance of their own stores.",
      },
      {
        title: "Plans, fees, and payments",
        text:
          "Plan prices and per-order fees are shown on the pricing page. Delivery companies may charge separate fees outside Matgarko subscription or per-order fees.",
      },
      {
        title: "Prohibited products and content",
        text:
          "We do not allow selling or showing any product or content that breaks Egyptian law or the law of the country the store sells in, the values of society, or Islamic Sharia. Examples include alcohol and intoxicants, drugs, pork products, pornographic or indecent content, gambling and betting, weapons and ammunition, counterfeit or stolen goods, selling medicines without a pharmacy license, and content that insults religions or incites hatred or violence. Matgarko may hide any such product or suspend the store.",
      },
      {
        title: "Modest images",
        text:
          "We encourage store and product images that are modest and suitable for the whole family, without inappropriate images of women. Clothes can be shown on a mannequin or without a model, for example. Matgarko may ask for changes to, or hide, any indecent image.",
      },
      {
        title: "Scams and fraud",
        text:
          "We act firmly against any store created to scam or defraud people, such as taking money without delivering orders, listing products that do not exist, impersonating another store or brand, or using fake prices, offers, or reviews. In these cases Matgarko may suspend the store immediately and without notice, delete it, bar its owner from registering again, and keep the necessary data and provide it to the competent authorities. Any customer can report a suspicious store through the contact page.",
      },
      {
        title: "Unused stores",
        text:
          "If a store has no products and no orders and its dashboard has not been used for 14 consecutive days, Matgarko may permanently delete the store and its data. We send a notice to the registered email or WhatsApp number at least 7 days before deletion, and signing in to the dashboard during that time cancels it. This rule never applies to a store that has products or orders. After deletion, the store address can be registered again.",
      },
      {
        title: "Service changes",
        text:
          "Features, pricing, and availability may change as the product develops. We aim to keep merchants informed about important changes that affect their stores.",
      },
    ],
  },
  privacy: {
    kicker: "Privacy",
    title: "How Matgarko handles account and store data",
    lead:
      "This English page explains the privacy approach in plain language. Matgarko uses account, store, and operational data to provide and improve the ecommerce service.",
    sections: [
      {
        title: "Visit sources and analytics",
        text: "With your permission, Google Analytics, Google Ads, and Meta Pixel measure visits and completed signups. These services may receive the page URL, referral source, cookie identifiers, and browser and connection information. Meta receives a completed-registration event after email verification and store provisioning, with a non-secret identifier to prevent duplicates. We keep the first recorded source and latest attributed campaign on your device for up to 90 days and may save them with your store registration. Without your permission, the signup form still sends where this visit came from (the link's tags and the site that sent you) with your registration; nothing is kept on your device and no advertising click IDs are sent. Signup events do not contain your password, verification code, or contact details, and we do not enable advanced matching of form data. You can decline measurement or change your cookie preferences. The optional discovery-source answer is stored separately from automatic attribution.",
      },
      {
        title: "Data we process",
        text:
          "We may process account information, store details, contact information, product data, order-related information, support messages, and technical usage data needed to operate the platform.",
      },
      {
        title: "How data is used",
        text:
          "Data is used to create accounts, operate stores, support merchants, maintain security, improve features, and communicate important service information.",
      },
      {
        title: "Third-party services",
        text:
          "Analytics, hosting, or communication providers may process limited data where needed to provide their part of the service. We may also provide necessary data to competent authorities when the law requires it, or when investigating fraud on the platform.",
      },
      {
        title: "Contact",
        text:
          "For privacy questions, contact Matgarko at support@matgarko.com.",
      },
    ],
  },
};

export const englishIndustries: Record<string, EnglishIndustryContent> = {
  restaurants: {
    slug: "restaurants",
    label: "Restaurants",
    title: "Online store builder for restaurants, food brands, and delivery menus",
    lead:
      "Create a store where customers can browse menu items, understand delivery options, and place orders without your team relying only on chat messages.",
    proof:
      "Useful for restaurants, cloud kitchens, bakeries, meal prep brands, and packaged food sellers in Egypt and Arabic-speaking markets.",
    features: [
      {
        title: "Menu-ready product pages",
        text:
          "Show categories, prices, product descriptions, images, and add-on details in a structured storefront that is easier to browse than social posts.",
      },
      {
        title: "Delivery expectations",
        text:
          "Make delivery zones, fees, timing, and contact details clear before customers place orders.",
      },
      {
        title: "Repeat orders",
        text:
          "A store link gives returning customers a faster path to order again, especially when paired with WhatsApp and social campaigns.",
      },
    ],
  },
  clothing: {
    slug: "clothing",
    label: "Clothing",
    title: "Launch a fashion ecommerce store with sizes, colors, and mobile-first product pages",
    lead:
      "Matgarko helps clothing sellers present collections clearly, organize variants, and give customers a smoother path from discovery to order.",
    proof:
      "Useful for local fashion brands, boutiques, modest wear, sportswear, handmade apparel, and Instagram-first clothing sellers.",
    features: [
      {
        title: "Collection structure",
        text:
          "Organize items by category, style, season, or campaign so shoppers do not need to scroll through old posts to find what is available.",
      },
      {
        title: "Variant clarity",
        text:
          "Use product descriptions to explain sizes, colors, fabric notes, care instructions, and delivery expectations.",
      },
      {
        title: "Cleaner conversion",
        text:
          "Send ad traffic and social followers to a storefront built for browsing and buying, not a long chat thread.",
      },
    ],
  },
  electronics: {
    slug: "electronics",
    label: "Electronics",
    title: "Create an electronics store with clear specs, pricing, and order handling",
    lead:
      "Electronics shoppers need details. Matgarko gives sellers a structured way to present specs, prices, stock, warranty notes, and delivery information.",
    proof:
      "Useful for accessories, gadgets, mobile accessories, small electronics, computer parts, and specialty tech sellers.",
    features: [
      {
        title: "Specification-led product pages",
        text:
          "Explain models, compatibility, warranty notes, included accessories, and product differences in a format customers can compare.",
      },
      {
        title: "Stock and price control",
        text:
          "Keep active products and prices easier to update as supply and exchange-sensitive costs change.",
      },
      {
        title: "Trust-building information",
        text:
          "Add clear delivery, return, and contact details so customers feel safer ordering higher-consideration products.",
      },
    ],
  },
  cosmetics: {
    slug: "cosmetics",
    label: "Cosmetics",
    title: "Build an online cosmetics and beauty store with content that helps shoppers choose",
    lead:
      "Beauty buyers need product benefits, usage notes, ingredients, shades, and trust signals. Matgarko helps you organize that information in a real storefront.",
    proof:
      "Useful for skincare, makeup, fragrance, hair care, personal care, and boutique beauty brands.",
    features: [
      {
        title: "Benefit-focused pages",
        text:
          "Move beyond product names by explaining use cases, skin or hair concerns, shade notes, and the products that pair well with each item.",
      },
      {
        title: "Campaign-ready categories",
        text:
          "Create collections for best sellers, routines, offers, seasonal launches, and influencer campaigns.",
      },
      {
        title: "Simple order path",
        text:
          "Give customers a clear place to choose products and submit orders after seeing content on social channels.",
      },
    ],
  },
  furniture: {
    slug: "furniture",
    label: "Furniture",
    title: "Open a furniture and home decor store with product details customers can inspect",
    lead:
      "Furniture shoppers need measurements, materials, colors, delivery details, and enough trust to make a considered purchase. Matgarko helps you present those details clearly.",
    proof:
      "Useful for furniture workshops, decor brands, home accessories, lighting, bedding, and made-to-order sellers.",
    features: [
      {
        title: "Detailed product information",
        text:
          "List dimensions, materials, colors, care notes, delivery expectations, and customization options in a structured page.",
      },
      {
        title: "Category browsing",
        text:
          "Help customers explore by room, style, product type, or collection instead of relying only on social media albums.",
      },
      {
        title: "Order qualification",
        text:
          "Use clear store content to reduce repeated questions before a customer contacts you about delivery or custom work.",
      },
    ],
  },
};

export const englishComparisons: Record<string, EnglishComparisonContent> = {
  easyorders: {
    slug: "easyorders",
    competitor: "EasyOrders",
    title: "Matgarko vs EasyOrders for merchants in Egypt and MENA",
    lead:
      "Both platforms help merchants sell online, but Matgarko is positioned as an Arabic-first store builder with simple EGP pricing and a low-risk path for new merchants.",
    verdict:
      "Choose Matgarko if you want a simple storefront, clear local pricing, and a launch path focused on small teams that are moving from social selling to structured ecommerce.",
    rows: [
      { factor: "Best fit", matgarko: "New and growing merchants that want an Arabic-first store.", competitor: "Merchants who already prefer the EasyOrders workflow." },
      { factor: "Pricing context", matgarko: "Starts free at a flat 3 EGP per order, with fake orders free; Pro is 2,000 EGP a month with no per-order fee.", competitor: "$0.04 per order, charged on every order including canceled ones, or $100 a month (about 5,600 EGP). Review current EasyOrders pricing before deciding." },
      { factor: "Setup style", matgarko: "No-code setup with storefront, products, orders, and local workflows.", competitor: "Platform-specific setup and feature set." },
      { factor: "Market focus", matgarko: "Egypt and Arabic-speaking commerce workflows.", competitor: "Egypt-focused ecommerce operations." },
    ],
    bestFor: ["Early stores", "Arabic-first teams", "Merchants testing demand", "Businesses that want EGP cost planning"],
    watchouts: ["Compare the exact features you use today", "Check current payment and shipping requirements before migration"],
  },
  shopify: {
    slug: "shopify",
    competitor: "Shopify",
    title: "Shopify alternative for Egypt and MENA merchants",
    lead:
      "Shopify is a powerful global ecommerce platform. Matgarko is a simpler local-first alternative for merchants who want Arabic-first operations and EGP pricing without a heavy technical setup.",
    verdict:
      "Choose Matgarko when local affordability, Arabic workflows, and a quick no-code launch matter more than Shopify's global app ecosystem.",
    rows: [
      { factor: "Pricing", matgarko: "EGP plans starting from free.", competitor: "Global subscription pricing that may be affected by exchange rates." },
      { factor: "Technical complexity", matgarko: "Built for merchants without a technical team.", competitor: "Powerful, but often depends on themes, apps, and setup decisions." },
      { factor: "Local workflow", matgarko: "Focused on Egypt and Arabic-commerce habits.", competitor: "Global defaults that may need localization work." },
      { factor: "Best use", matgarko: "Fast local launch and lower initial risk.", competitor: "Advanced global stores with app-heavy needs." },
    ],
    bestFor: ["Egyptian sellers", "Small teams", "Arabic-first catalogs", "Stores that want EGP pricing"],
    watchouts: ["Shopify may be better for complex international expansion", "Compare app requirements before choosing"],
  },
  salla: {
    slug: "salla",
    competitor: "Salla",
    title: "Salla alternative for merchants outside the Gulf and in Egypt",
    lead:
      "Salla is well known in the Gulf. Matgarko focuses on Egyptian and Arabic-speaking merchants who need practical local pricing and a simpler path to launch.",
    verdict:
      "Choose Matgarko if your business is built around Egypt-first workflows and you want software priced and positioned for that market.",
    rows: [
      { factor: "Regional focus", matgarko: "Egypt-first with MENA-facing English content.", competitor: "Strong Gulf-market positioning." },
      { factor: "Pricing context", matgarko: "EGP pricing and free start option.", competitor: "Review plan currency and local fit for your market." },
      { factor: "Audience", matgarko: "Arabic-speaking merchants moving online.", competitor: "Gulf merchants and regional sellers." },
      { factor: "Launch path", matgarko: "Simple no-code setup for early and growing stores.", competitor: "Feature set depends on current Salla plans and availability." },
    ],
    bestFor: ["Egypt-based stores", "Arabic-first operators", "Merchants who want EGP planning", "Teams comparing Gulf platforms"],
    watchouts: ["Salla may fit Gulf-focused selling better", "Confirm payment and logistics fit for your country"],
  },
  woocommerce: {
    slug: "woocommerce",
    competitor: "WooCommerce",
    title: "WooCommerce alternative without hosting, plugins, or developer maintenance",
    lead:
      "WooCommerce can be flexible, but it requires WordPress hosting, plugin choices, maintenance, and technical decisions. Matgarko gives merchants a hosted ecommerce path with less setup burden.",
    verdict:
      "Choose Matgarko if you want to launch and operate the store without managing WordPress, hosting, security updates, and plugin conflicts.",
    rows: [
      { factor: "Setup", matgarko: "Hosted no-code ecommerce platform.", competitor: "WordPress plus WooCommerce setup." },
      { factor: "Maintenance", matgarko: "Platform-managed software path.", competitor: "Hosting, updates, plugins, backups, and security need attention." },
      { factor: "Flexibility", matgarko: "Focused merchant workflows.", competitor: "Very flexible if you have technical support." },
      { factor: "Best use", matgarko: "Merchants who want simplicity.", competitor: "Teams comfortable managing WordPress infrastructure." },
    ],
    bestFor: ["Non-technical merchants", "Fast launches", "Small teams", "Stores avoiding plugin maintenance"],
    watchouts: ["WooCommerce may be better for custom WordPress builds", "Advanced custom features may require a developer either way"],
  },
};

export const englishBlogArticles: BlogArticle[] = [
  {
    slug: "how-to-create-online-store-egypt",
    title: "How to create an online store in Egypt in 2026",
    description:
      "A practical step-by-step guide for launching an ecommerce store in Egypt: product choice, platform setup, payment, shipping, and first-order readiness.",
    category: "Launch guide",
    readingTime: "8 min read",
    publishDate: "2026-06-26",
    content: [
      {
        type: "p",
        text:
          "Creating an online store in Egypt is no longer only for companies with a developer budget. The important part is not just publishing a website; it is preparing a store that customers can understand, order from, and trust.",
      },
      {
        type: "h2",
        text: "1. Start with a focused catalog",
      },
      {
        type: "p",
        text:
          "Choose a small first catalog that you can price, photograph, describe, and deliver well. A tight catalog makes launch faster and gives you cleaner feedback from customers.",
      },
      {
        type: "ul",
        items: ["Pick your first product group", "Prepare prices and stock", "Write simple product descriptions", "Confirm delivery feasibility"],
      },
      {
        type: "h2",
        text: "2. Choose a store platform that fits local operations",
      },
      {
        type: "p",
        text:
          "For Egypt, look for EGP pricing, Arabic-ready content, cash-on-delivery support, clear delivery pricing, and a dashboard that your team can use without technical training.",
      },
      {
        type: "h2",
        text: "3. Build the storefront before running ads",
      },
      {
        type: "p",
        text:
          "Add your store name, logo, categories, product photos, prices, return notes, contact details, and checkout expectations before you send traffic from Facebook, Instagram, TikTok, or Google.",
      },
      {
        type: "h2",
        text: "4. Prepare payment and delivery",
      },
      {
        type: "p",
        text:
          "With Matgarko, customers pay on delivery. Set clear delivery prices and agree on delivery times and collection arrangements with your courier.",
      },
      {
        type: "h2",
        text: "5. Test the first order flow",
      },
      {
        type: "ol",
        items: ["Open the store link on mobile", "Place a test order", "Check the order notification", "Confirm customer contact details", "Review delivery and payment instructions"],
      },
      {
        type: "callout",
        text:
          "Start simple. Your first goal is not a perfect store; it is a store that can receive real orders and teach you what customers ask before buying.",
      },
    ],
  },
  {
    slug: "cost-of-online-store-egypt-2026",
    title: "Cost of creating an online store in Egypt in 2026",
    description:
      "Understand the real cost of ecommerce in Egypt, including platform fees, commissions, domain cost, shipping, and day-to-day operating work.",
    category: "Pricing",
    readingTime: "6 min read",
    publishDate: "2026-06-26",
    content: [
      {
        type: "p",
        text:
          "The cost of an online store is more than the monthly platform price. You also need to think about commissions, delivery cost, product photography, returns, and the time your team spends managing orders.",
      },
      {
        type: "h2",
        text: "Common ecommerce cost models",
      },
      {
        type: "ul",
        items: ["Free plan with commission", "Monthly subscription", "Subscription plus lower commission", "Custom development and hosting"],
      },
      {
        type: "h2",
        text: "Typical costs to plan for",
      },
      {
        type: "p",
        text:
          "A new store may pay 0 EGP monthly plus a small fee per order, then move to a 2,000 EGP monthly plan as volume grows. Other costs can include a custom domain, product photos, ads, shipping, and returns.",
      },
      {
        type: "h2",
        text: "When does a paid plan make sense?",
      },
      {
        type: "p",
        text:
          "If your per-order fees on the free plan add up to more than a monthly plan with no per-order fee, upgrading is usually financially smarter.",
      },
      {
        type: "callout",
        text:
          "Do the math monthly. A free plan is excellent for testing, but a paid plan can protect your margin once order volume becomes predictable.",
      },
    ],
  },
  {
    slug: "best-ecommerce-platform-egypt",
    title: "Best ecommerce platform for Egypt: what merchants should compare",
    description:
      "A practical comparison framework for Egyptian merchants choosing between local ecommerce platforms, Shopify, WooCommerce, and social selling.",
    category: "Comparison",
    readingTime: "7 min read",
    publishDate: "2026-06-26",
    content: [
      {
        type: "p",
        text:
          "The best ecommerce platform for Egypt is not always the one with the longest feature list. It is the one that matches your payment habits, delivery reality, team skills, budget, and customer language.",
      },
      {
        type: "h2",
        text: "What to compare first",
      },
      {
        type: "ul",
        items: ["EGP pricing and exchange-rate exposure", "Cash-on-delivery support", "Shipping zone setup", "Arabic storefront and support", "Ease of use for non-technical teams"],
      },
      {
        type: "h2",
        text: "Global platforms vs local platforms",
      },
      {
        type: "p",
        text:
          "Global platforms can be powerful, especially for international stores. Local-first platforms can be easier for early Egyptian merchants because pricing, support, and store setup are closer to the market's real operating habits.",
      },
      {
        type: "h2",
        text: "The simple decision",
      },
      {
        type: "p",
        text:
          "If you need a complex international ecosystem, compare Shopify and WooCommerce carefully. If you need a quick, affordable, Arabic-first launch, Matgarko is built for that starting point.",
      },
    ],
  },
  {
    slug: "free-online-store-pros-cons",
    title: "Free online store builders: benefits, limits, and when to upgrade",
    description:
      "Learn when a free ecommerce plan is useful, what limits to expect, and how to decide when commission becomes more expensive than a paid plan.",
    category: "Beginner guide",
    readingTime: "5 min read",
    publishDate: "2026-06-26",
    content: [
      {
        type: "p",
        text:
          "A free online store is a good way to start, but free does not always mean zero cost. Many free plans charge commission, limit advanced features, or keep you on a platform-branded setup until you upgrade.",
      },
      {
        type: "h2",
        text: "Why free plans are useful",
      },
      {
        type: "ul",
        items: ["You can test demand before paying monthly", "You learn the dashboard", "You validate product photos and descriptions", "You avoid early fixed costs"],
      },
      {
        type: "h2",
        text: "The limits to watch",
      },
      {
        type: "ul",
        items: ["Commission can grow with sales", "Some features may require a paid plan", "Custom domain setup may be limited", "Operational work still takes time"],
      },
      {
        type: "h2",
        text: "When to upgrade",
      },
      {
        type: "p",
        text:
          "Upgrade when the paid plan gives you lower total cost, better margin control, or features that directly improve your conversion and operations.",
      },
    ],
  },
  {
    slug: "reduce-fake-cod-orders-egypt",
    title: "How to reduce fake cash-on-delivery orders",
    description:
      "Practical steps to cut fake cash-on-delivery orders: clear pricing, number checks, WhatsApp confirmation, blocking repeat offenders, and tracking delivery rate.",
    category: "Beginner guide",
    readingTime: "6 min read",
    publishDate: "2026-11-19",
    content: [
      {
        type: "p",
        text:
          "A fake cash-on-delivery order is the most expensive order in your store: you paid for the ad, packed the parcel, shipped it, and it came back uncollected. You cannot remove them completely, but a few simple steps before and after shipping reduce them noticeably.",
      },
      {
        type: "h2",
        text: "Show the full price before the order",
      },
      {
        type: "p",
        text:
          "Many refusals at the door come from surprise. Show the product price, the delivery fee for the customer's area, and the expected delivery time before the order is confirmed.",
      },
      {
        type: "h2",
        text: "Check every order when it arrives",
      },
      {
        type: "ul",
        items: ["Does the phone number look real?", "Does the same number already have an open order?", "Did several orders arrive from the same number or connection?", "Is the address clear and logical?"],
      },
      {
        type: "p",
        text:
          "In Matgarko, the fake-order shield checks each order the moment it is created and warns you about a duplicate number with an open order in the last 24 hours, many orders from the same number or connection, or a number whose owner refused delivery before.",
      },
      {
        type: "h2",
        text: "Confirm on WhatsApp, block repeat offenders, and record refusals",
      },
      {
        type: "ul",
        items: [
          "Send a short message with the product, the total, and the address, and ask the customer to confirm before shipping",
          "Block numbers that repeat fake orders so they cannot order again",
          "Record refused deliveries so you can see your real delivery rate",
        ],
      },
      {
        type: "callout",
        text: "Tip: start with two steps this week, a clear total price and WhatsApp confirmation before shipping. Compare your delivery rate after two weeks and add the rest as needed.",
      },
    ],
  },
  {
    slug: "confirm-orders-whatsapp-before-shipping",
    title: "Confirm orders on WhatsApp before shipping: ready messages",
    description:
      "Ready-to-use WhatsApp messages to confirm cash-on-delivery orders before shipping: when to send, what to write, how to follow up, and how to measure the effect.",
    category: "Beginner guide",
    readingTime: "6 min read",
    publishDate: "2026-11-25",
    content: [
      {
        type: "p",
        text: "A short WhatsApp message before shipping is the cheapest way to protect your orders. It does not guarantee delivery, but it exposes unserious orders, fixes missing addresses, and lets the customer know the amount before the courier arrives.",
      },
      {
        type: "h2",
        text: "Why confirm before shipping?",
      },
      {
        type: "p",
        text: "With cash on delivery the risk is yours: the ad is paid, the product is packed, and shipping is charged. Confirming first costs two minutes instead of a full return.",
      },
      {
        type: "ul",
        items: ["Check that the phone owner really placed the order", "Review product, size, colour and quantity", "Fix the address and get a backup number for the courier"],
      },
      {
        type: "h2",
        text: "When to send it",
      },
      {
        type: "p",
        text: "Within the first hour after the order, while the customer still remembers the ad. If the order arrives at night, send the message in the morning.",
      },
      {
        type: "h2",
        text: "Message 1: confirm the order",
      },
      {
        type: "p",
        text: "Include the store name, product and quantity, the total with delivery, the address, and ask the customer to reply \"confirm\" so you can prepare the shipment.",
      },
      {
        type: "h2",
        text: "Message 2: fix the address",
      },
      {
        type: "p",
        text: "If the address is incomplete, ask directly for the area, street, building, floor and a nearby landmark, plus a second contact number.",
      },
      {
        type: "h2",
        text: "Message 3: follow up with no reply",
      },
      {
        type: "ol",
        items: ["Wait a reasonable few hours", "Send one short follow-up", "Try one call for larger orders", "After two attempts, hold or cancel the order and record the reason"],
      },
      {
        type: "h2",
        text: "After shipping",
      },
      {
        type: "p",
        text: "Tell the customer the delivery window and the amount to have ready, so the courier is not turned away at the door.",
      },
      {
        type: "h2",
        text: "Stay organised and measure",
      },
      {
        type: "p",
        text: "Save the messages as templates and mark each order as confirmed or waiting. In Matgarko you can track each order's status from the dashboard or the app, and record a refused delivery to see your real delivery rate. Orders you record yourself from WhatsApp are not counted. Compare two weeks of orders received, confirmed and delivered against the two weeks before.",
      },
      {
        type: "callout",
        text: "Tip: start with one confirmation message that includes the total with delivery and the address, and run it for a full week before adding more templates.",
      },
    ],
  },
  {
    slug: "facebook-ads-landing-page-egypt",
    title: "Facebook ads landing page: what makes it sell",
    description:
      "What a landing page needs to sell from Facebook ads with cash on delivery: a clear headline, real photos, a total price, a short form, speed and tracking.",
    category: "Beginner guide",
    readingTime: "6 min read",
    publishDate: "2026-12-02",
    content: [
      {
        type: "p",
        text: "You paid for the click, the customer opened the page, and left without ordering. Often the problem is the page, not the ad. This guide covers the practical elements that separate a page that brings orders from one that burns budget.",
      },
      {
        type: "h2",
        text: "Send each ad to a page with one goal",
      },
      {
        type: "p",
        text: "Point the ad at the product page or a dedicated page, not the store home page, so the customer is not lost among many products. On Matgarko you can make a landing page for any product, with its offers and order form on the page.",
      },
      {
        type: "h2",
        text: "First screen: match the ad's promise",
      },
      {
        type: "p",
        text: "Show the same product, image and promise as the ad, with a clear headline, a visible price and an order button without scrolling far.",
      },
      {
        type: "h2",
        text: "Real photos and short benefits",
      },
      {
        type: "p",
        text: "With cash on delivery the customer cannot touch the product, so use real photos from several angles and answer the questions you get on WhatsApp: material, size, colour, exchange policy and delivery time.",
      },
      {
        type: "h2",
        text: "Total price and a short form",
      },
      {
        type: "p",
        text: "Show the product price and delivery cost before confirming, and say payment is on delivery. Ask only for name, phone number, governorate and address, and quantity or size if needed.",
      },
      {
        type: "h2",
        text: "Trust, speed and mobile",
      },
      {
        type: "p",
        text: "State your exchange policy, show a real WhatsApp number, and give an honest delivery time. Most ad clicks come from phones, so compress images and test the page on mobile data.",
      },
      {
        type: "h2",
        text: "Tracking: know which ad brought the order",
      },
      {
        type: "p",
        text: "Make sure the Facebook pixel records the actual order, not just the page view. Matgarko supports the Meta pixel with Conversions API and shows the source of each order. Compare campaigns by delivery rate, not order count alone, and change one element at a time.",
      },
      {
        type: "callout",
        text: "Tip: open your ad on your phone as a new customer and follow the path to the order button. If you have to hunt for the price or shipping, your customer will too.",
      },
    ],
  },
  {
    slug: "calculate-real-profit-per-order-cod-egypt",
    title: "How to calculate your real profit per cash-on-delivery order",
    description:
      "Work out your real profit per cash-on-delivery order: product cost, shipping, returns, ads and platform fees, with a simple worked example and steps.",
    category: "Beginner guide",
    readingTime: "6 min read",
    publishDate: "2026-12-09",
    content: [
      {
        type: "p",
        text: "Many merchants calculate profit as selling price minus purchase price. That is not your real profit. Between the order and the money in your hand sit ad spend, shipping, packaging and orders that came back uncollected.",
      },
      {
        type: "h2",
        text: "Product profit is not order profit",
      },
      {
        type: "p",
        text: "Order profit is what remains after every expense of getting the product to a customer who actually paid. Some orders you receive will not be delivered, but their costs were already paid, so calculate on delivered orders, not received ones.",
      },
      {
        type: "h2",
        text: "List every cost",
      },
      {
        type: "p",
        text: "Product cost, packaging, shipping paid versus shipping charged, ad spend, platform fees per order, return costs (shipping both ways and damage), and staff pay if any.",
      },
      {
        type: "h2",
        text: "Ad cost per delivered order",
      },
      {
        type: "p",
        text: "Divide total ad spend by delivered orders, not received orders. The lower your delivery rate, the higher the real cost of each order at the same ad price.",
      },
      {
        type: "h2",
        text: "A worked example with made-up numbers",
      },
      {
        type: "p",
        text: "Illustration only, not real store results. Price 400 EGP, product cost 180, packaging 10, shipping charged equals shipping paid. Ad spend 1,000 EGP brought 10 orders: 7 delivered, 3 returned at 120 EGP each in round-trip shipping, platform fee 3 EGP per order. Delivered profit 7 x 210 = 1,470, minus ads 1,000 = 470, minus fees 30 = 440, minus returns 360 = 80 EGP. That is about 8 EGP per order received, although the product looks like it earns 210 on paper.",
      },
      {
        type: "h2",
        text: "Find your break-even delivery rate",
      },
      {
        type: "p",
        text: "Change the number of delivered orders in the example until the net result nears zero. Treat that delivery rate as a red line, and pause or adjust any campaign that falls below it.",
      },
      {
        type: "h2",
        text: "Improve both sides",
      },
      {
        type: "p",
        text: "Lower costs by reviewing purchase price, packaging size and courier rates per governorate. Raise delivery by showing the total price up front, confirming on WhatsApp before shipping, and blocking numbers that refuse delivery.",
      },
      {
        type: "h2",
        text: "Track it weekly",
      },
      {
        type: "p",
        text: "Spend half an hour a week on three numbers: orders received, orders delivered and ad spend. On Matgarko you can follow each order's status, record refused deliveries to see your real delivery rate, and see each order's source to compare campaigns. The Starter plan has no monthly subscription and costs 3 EGP per order.",
      },
      {
        type: "callout",
        text: "Tip: keep a simple sheet for your best-selling product and update it weekly. If net profit per order is lower than expected, look at your delivery rate before raising ad budget.",
      },
    ],
  },
  {
    slug: "bundle-offers-free-shipping-increase-order-value-egypt",
    title: "Buy 2 offers and free shipping: raise your order value",
    description:
      "Raise order value with buy-2-and-save offers and free shipping on cash on delivery: check your margin, set a free-shipping threshold, and track results.",
    category: "Beginner guide",
    readingTime: "6 min read",
    publishDate: "2026-12-16",
    content: [
      {
        type: "p",
        text: "Most merchants try to grow by spending more on ads. A cheaper route is raising the value of each order from customers who already arrived. Buy-2-and-save offers and free shipping above a threshold are common ways, but they must be calculated: a wrong offer can add orders and cut profit at once.",
      },
      {
        type: "h2",
        text: "Why order value matters on cash on delivery",
      },
      {
        type: "p",
        text: "Ad cost, shipping and packaging are roughly fixed per order, whether it holds one item or two. The second item shares costs that a brand-new order would pay in full, and shipping becomes a smaller share of the total.",
      },
      {
        type: "h2",
        text: "Check your margin first",
      },
      {
        type: "p",
        text: "Every discount comes out of your margin. Work out profit per item after product cost and packaging, then ask whether two items at a discount earn more than one item at full price. If not, the offer buys orders at the expense of profit.",
      },
      {
        type: "h2",
        text: "Designing a buy-2-and-save offer",
      },
      {
        type: "p",
        text: "Discount the pair or the second item, not each item alone. Options: a fixed price for two, a reduced second item, a ready bundle of two products that go together, or tiers for two and three items. Keep it understandable in two seconds and show the saving in pounds.",
      },
      {
        type: "h2",
        text: "Free shipping with a threshold",
      },
      {
        type: "p",
        text: "Unconditional free shipping eats profit on small orders. Set a minimum above your current average order so customers need to add one item to reach it, and check real courier cost per governorate before choosing the number.",
      },
      {
        type: "h2",
        text: "Show the offer where customers decide",
      },
      {
        type: "p",
        text: "Put it on the product page, in the ad and landing page with the same wording, in the cart as a reminder of how much is left for free shipping, and in the WhatsApp confirmation message as a polite suggestion.",
      },
      {
        type: "h2",
        text: "A worked example with made-up numbers",
      },
      {
        type: "p",
        text: "Illustration only, not real store results. A product sells for 300 EGP and costs 150 including packaging. Offering two for 540 EGP instead of 600 earns 240 per order against 150 for a single item, so 90 more if ads and shipping do not change. But if half of buyers would have paid full price for two anyway, the offer costs you 60 on them, so measure the real result.",
      },
      {
        type: "h2",
        text: "Track results after delivery",
      },
      {
        type: "p",
        text: "After two weeks compare average order value, items per order and delivery rate, since larger orders cost more when returned. Confirm big orders on WhatsApp before shipping. On Matgarko, coupons and discounts and delivery area prices are available on every plan, and you can see each order's source and your delivery rate in the dashboard. The Starter plan has no monthly subscription and costs 3 EGP per order.",
      },
      {
        type: "callout",
        text: "Tip: change one thing at a time, either the offer or the free-shipping threshold, and leave it at least a week before judging it.",
      },
      {
        type: "h2",
        text: "Summary",
      },
      {
        type: "p",
        text: "Start from your margin, keep the offer simple, set the free-shipping threshold near your average order, show it on the page, cart and WhatsApp confirmation, and compare results after delivery. Test one offer for two weeks, then let the numbers decide.",
      },
    ],
  },
  {
    slug: "recover-abandoned-checkouts-cod-egypt",
    title: "Win back customers who did not finish the order",
    description:
      "Win back customers who started an order but did not finish on cash on delivery: find why they leave, message them politely on WhatsApp, and measure honestly.",
    category: "Beginner guide",
    readingTime: "6 min read",
    publishDate: "2026-12-23",
    content: [
      {
        type: "p",
        text: "Many merchants only look at the orders that arrived. They rarely ask about the visitors who opened the order form, started typing, and left. That customer was close to buying, and you already paid for the ad that brought them. This article covers why orders go unfinished, how to reach out politely, and how to check that the effort works.",
      },
      {
        type: "h2",
        text: "What is an abandoned checkout?",
      },
      {
        type: "p",
        text: "It is a visitor who opened a product page or order form and started entering a name or number but never pressed confirm. On cash on delivery there is no card to enter, so the reason is usually hesitation, distraction, or an unanswered question rather than a technical problem.",
      },
      {
        type: "h2",
        text: "Why customers leave",
      },
      {
        type: "p",
        text: "No single number fits every store, so treat these as possibilities to check on your own store:",
      },
      {
        type: "ul",
        items: ["The total with shipping appeared late or was unclear", "The form is long and asks for too much on a phone", "The customer needed to ask about size, material, or delivery time", "The page loads slowly on a weak connection", "The ad promised one thing and the page said another", "The customer got distracted and meant to finish later"],
      },
      {
        type: "h2",
        text: "Know who left before you reach out",
      },
      {
        type: "p",
        text: "You cannot follow up with someone you cannot see. Matgarko has an Abandoned checkouts view that shows who typed a number and left, with a ready text you can send on WhatsApp so a lost visit can become an order. Focus on entries that have contact details.",
      },
      {
        type: "h2",
        text: "Send a short, polite message",
      },
      {
        type: "p",
        text: "Tone matters. The message is help, not pressure. Use your name and store name, mention the product, and offer help:",
      },
      {
        type: "ol",
        items: ["Greet and introduce yourself and your store", "Mention the product they were ordering", "Offer help with size or delivery questions", "State the next step: send the address and you will register the order"],
      },
      {
        type: "p",
        text: "Do not send the identical text to everyone; at least change the product name. One or two spaced messages are enough. If the customer does not reply, respect that.",
      },
      {
        type: "h2",
        text: "Pick a sensible time",
      },
      {
        type: "p",
        text: "A message a few hours after leaving works better than one a week later, because the product is still fresh. Avoid late-night messages. Try different times and record which gets more replies instead of assuming.",
      },
      {
        type: "h2",
        text: "Fix the cause, not just the customer",
      },
      {
        type: "p",
        text: "If many people ask the same question, answer it on the page. Shorten the form, show the total with shipping before the button, and check mobile speed. One page fix helps every future visitor; a message helps one.",
      },
      {
        type: "h2",
        text: "Measure honestly",
      },
      {
        type: "p",
        text: "Keep a simple two-week table: how many you messaged, how many replied, how many became orders, and how many of those were delivered. Delivered is what matters, since a registered order that comes back is not a win. Confirm these orders on WhatsApp before shipping like any other.",
      },
      {
        type: "callout",
        text: "Tip: before sending, ask yourself whether you would read this message as help or as pressure. If it feels like pressure, shorten it and offer help instead.",
      },
      {
        type: "h2",
        text: "Summary",
      },
      {
        type: "p",
        text: "A customer who left mid-order is not a final loss. Find out who they are, send a polite message that offers help, fix the cause of hesitation on the page, and judge the effort by delivered orders. Try it for two weeks on one product and continue if the numbers support it.",
      },
    ],
  },
  {
    slug: "product-photos-with-phone-online-store-egypt",
    title: "Photograph your products with a phone for your online store",
    description:
      "Photograph products with your phone for your online store: daylight, a clean background, the angles to cover, and how to prepare and upload photos.",
    category: "Beginner guide",
    readingTime: "6 min read",
    publishDate: "2026-12-30",
    content: [
      { type: "p", text: "On cash on delivery the customer cannot touch the product before ordering, so the photo does the convincing. You do not need an expensive camera or a studio: an ordinary phone and a little setup give clear, honest photos." },
      { type: "h2", text: "Set up light and background" },
      { type: "ul", items: ["Place the product near a window so light comes from the side", "Skip the flash, which creates glare and harsh shadows", "Bounce light back with a white sheet or card opposite the window", "Use a plain background such as white paper, a plain cloth, or a clean table, and wipe dust off the product first"] },
      { type: "h2", text: "Shots every product needs" },
      { type: "ol", items: ["A clear front shot on a clean background as the main photo", "A side, back, or top shot depending on the product", "A close-up of material, stitching, or texture", "A size shot with the product in your hand or next to a familiar object", "The product in use, if it helps the customer picture it", "Available sizes or colors side by side"] },
      { type: "h2", text: "Phone tips and light editing" },
      { type: "p", text: "Clean the lens, hold the phone steady by resting your elbows or using a simple stand, turn on the grid, and move closer instead of zooming. Edit lightly: crop to the product, raise brightness a little, and match the real color. Do not over-filter or change the product color, because a customer who receives something different from the photo often refuses it and you bear the shipping and return." },
      { type: "h2", text: "Upload to your store" },
      { type: "p", text: "In Matgarko you add a product with its photos and price from the dashboard or the merchant Android app, so you can shoot and upload from the same phone. You can also import up to 500 products from an Excel file. Put the clearest photo first." },
      { type: "callout", text: "Tip: after publishing, open your store on another phone as a customer and compare the photos with the product in your hand. If color or size looks different, reshoot before paying for ads." },
      { type: "h2", text: "Common mistakes" },
      { type: "ul", items: ["Shooting in weak light or with flash", "A cluttered background", "Only one photo per product", "Filters that change the product color", "Photos that do not match the actual product", "A dirty lens and shaky shots"] },
      { type: "h2", text: "Summary" },
      { type: "p", text: "Clear, honest photos sell more and bring fewer returns. Use daylight and a clean background, cover several angles, and edit lightly without changing the truth. Try it on one product today and compare with the old photo." },
    ],
  },
];

export const englishSeoPages: Record<string, EnglishSeoEntry> = {
  "/en/download": {
    title: "Download Matgarko for Android | Manage your store on mobile",
    description: "Get Matgarko for Android on Google Play to manage orders, products, and inventory from your phone, or use your store dashboard in the browser.",
    keywords: ["download Matgarko", "Android merchant app", "Matgarko APK"],
  },
  "/en": {
    title: "Run your online store from your phone | Matgarko",
    description:
      "Create and run your online store from your phone. An Arabic-first ecommerce platform for solo merchants in Egypt and the Arab world. Start free, without coding.",
    keywords: ["ecommerce platform MENA", "online store builder Middle East", "create online store Egypt", "Arabic ecommerce platform", "Matgarko"],
  },
  "/en/solutions": {
    title: "Ecommerce store management solutions | Matgarko",
    description:
      "Manage storefronts, products, Excel imports, orders, customers, offers, Meta Pixel, and sales and profit statistics in one Arabic-first ecommerce platform.",
    keywords: ["ecommerce store management", "online store dashboard", "product and order management", "Arabic ecommerce software", "store statistics"],
  },
  "/en/integrations": {
    title: "Cash on delivery, online payment, delivery prices | Matgarko",
    description:
      "Take orders by cash on delivery, InstaPay transfer, or card through Paymob and Kashier, set delivery prices by area, and connect Meta Pixel, the Conversions API, TikTok Pixel, and Google Analytics to your store.",
    keywords: ["cash on delivery ecommerce", "online store payment gateway Egypt", "Paymob", "Kashier", "store delivery prices", "delivery areas", "Meta Pixel for online store", "Conversions API"],
  },
  "/en/themes": {
    title: "Online store templates and design, ready for phones | Matgarko",
    description:
      "17 ready store templates by kind of store that you preview before using, an AI designer that suggests a full look, color palettes for your kind of business, your logo, fonts, and a home page builder.",
    keywords: ["online store templates", "online store design", "AI store designer", "mobile online store", "store color palettes", "Arabic online store design"],
  },
  "/en/landing-pages": {
    title: "Product landing pages with an order form | Matgarko",
    description:
      "Make a landing page for your product in minutes without a designer: 3 ready pages filled from your product, quantity offers and an order form on the page, and a link with results for each ad. Free on every plan.",
    keywords: ["product landing page", "landing page builder", "Arabic landing page", "cash on delivery landing page", "landing page with order form", "Facebook ads landing page builder"],
  },
  "/en/getting-started": {
    title: "How to start an online store with Matgarko",
    description:
      "A clear launch path for creating your store, adding products, setting delivery and payment details, and publishing your first ecommerce catalog.",
    keywords: ["start online store", "ecommerce launch checklist", "create online store Egypt", "Matgarko guide"],
  },
  "/en/pricing": {
    title: "Online store pricing in Egypt | Matgarko plans",
    description:
      pricingSummary("en"),
    keywords: ["online store pricing Egypt", "ecommerce platform pricing", "free online store Egypt", "EGP ecommerce plans"],
  },
  "/en/about": {
    title: "About Matgarko | Arabic-first ecommerce platform",
    description:
      "Matgarko helps merchants in Egypt and Arabic-speaking markets launch online stores faster without custom development or heavy technical setup.",
    keywords: ["about Matgarko", "Arabic ecommerce platform", "Egypt ecommerce software", "MENA ecommerce SaaS"],
  },
  "/en/contact": {
    title: "Contact Matgarko | Ecommerce setup support",
    description:
      "Contact Matgarko by WhatsApp or email to ask about ecommerce pricing, store setup, migration, or launching your online store.",
    keywords: ["contact Matgarko", "ecommerce setup support", "online store support Egypt", "Matgarko WhatsApp"],
  },
  "/en/login": {
    title: "Access your store and dashboard | Matgarko",
    description: "Open your existing Matgarko store dashboard, copy your store link, or get help finding it.",
    keywords: ["Matgarko login", "store dashboard", "find my store"],
    noindex: true,
  },
  "/en/register": {
    title: "Create your Matgarko store account",
    description:
      "Start creating your Matgarko online store account and prepare your store name, link, and launch information.",
    keywords: ["register Matgarko", "create store account", "start ecommerce store"],
    noindex: true,
  },
  "/en/terms": {
    title: "Terms and conditions | Matgarko",
    description:
      "English summary of Matgarko terms covering merchant responsibility, platform use, plan and per-order fees, content, and service changes.",
    keywords: ["Matgarko terms", "ecommerce platform terms", "online store terms"],
  },
  "/en/privacy": {
    title: "Privacy policy | Matgarko",
    description:
      "English privacy summary explaining how Matgarko handles account, store, support, and operational data for the ecommerce service.",
    keywords: ["Matgarko privacy", "ecommerce privacy policy", "store data privacy"],
  },
  "/en/store/restaurants": {
    title: "Online store builder for restaurants in Egypt and MENA | Matgarko",
    description:
      "Create an online restaurant store or delivery menu with clear products, prices, delivery expectations, and order handling.",
    keywords: ["online store for restaurants", "restaurant ecommerce Egypt", "food delivery store builder", "online menu builder"],
  },
  "/en/store/clothing": {
    title: "Online clothing store builder for Egypt and MENA | Matgarko",
    description:
      "Launch a fashion ecommerce store with mobile-ready product pages, collection structure, size notes, color details, and simple order handling.",
    keywords: ["online clothing store builder", "fashion ecommerce Egypt", "sell clothes online MENA", "clothing ecommerce platform"],
  },
  "/en/store/electronics": {
    title: "Electronics ecommerce store builder | Matgarko",
    description:
      "Create an electronics store with clear specifications, pricing, product details, stock visibility, and local ecommerce workflows.",
    keywords: ["electronics ecommerce store", "sell electronics online Egypt", "gadget store builder", "tech ecommerce platform"],
  },
  "/en/store/cosmetics": {
    title: "Cosmetics and beauty online store builder | Matgarko",
    description:
      "Build an online cosmetics store with product benefits, shade notes, routines, offers, and a cleaner path from social content to orders.",
    keywords: ["cosmetics online store", "beauty ecommerce Egypt", "skincare store builder", "sell cosmetics online"],
  },
  "/en/store/furniture": {
    title: "Furniture and home decor online store builder | Matgarko",
    description:
      "Open a furniture or home decor ecommerce store with dimensions, materials, colors, delivery details, and structured product pages.",
    keywords: ["furniture ecommerce store", "home decor online store", "sell furniture online Egypt", "furniture store builder"],
  },
  "/en/blog": {
    title: "Matgarko blog | Ecommerce guides for Egypt and MENA",
    description:
      "Practical ecommerce guides about creating online stores, pricing, platform comparisons, free plans, and growth for merchants in Egypt and MENA.",
    keywords: ["ecommerce blog Egypt", "MENA ecommerce guides", "online store tips", "Matgarko blog"],
    type: "website",
  },
  "/en/blog/how-to-create-online-store-egypt": {
    title: "How to create an online store in Egypt in 2026 | Matgarko",
    description:
      "A practical step-by-step guide for launching an ecommerce store in Egypt: product choice, platform setup, payment, shipping, and first-order readiness.",
    keywords: ["how to create online store Egypt", "start ecommerce Egypt 2026", "online store launch guide", "create ecommerce store"],
    type: "article",
  },
  "/en/blog/cost-of-online-store-egypt-2026": {
    title: "Cost of creating an online store in Egypt in 2026 | Matgarko",
    description:
      "Understand ecommerce costs in Egypt, including platform fees, commissions, domain cost, shipping, and day-to-day operating work.",
    keywords: ["online store cost Egypt", "ecommerce pricing Egypt", "cost to start ecommerce store", "Matgarko pricing"],
    type: "article",
  },
  "/en/blog/best-ecommerce-platform-egypt": {
    title: "Best ecommerce platform for Egypt: what to compare | Matgarko",
    description:
      "A practical framework for Egyptian merchants comparing local ecommerce platforms, Shopify, WooCommerce, and social selling.",
    keywords: ["best ecommerce platform Egypt", "Shopify alternative Egypt", "WooCommerce alternative Egypt", "Arabic ecommerce platform"],
    type: "article",
  },
  "/en/blog/free-online-store-pros-cons": {
    title: "Free online store builders: benefits and limits | Matgarko",
    description:
      "Learn when a free ecommerce plan is useful, what limits to expect, and how to decide when commission becomes more expensive than a paid plan.",
    keywords: ["free online store builder", "free ecommerce store Egypt", "online store commission", "start online store free"],
    type: "article",
  },
  "/en/blog/reduce-fake-cod-orders-egypt": {
    title: "How to reduce fake cash-on-delivery orders | Matgarko",
    description:
      "Practical steps to cut fake cash-on-delivery orders: clear pricing, number checks, WhatsApp confirmation, blocking repeat offenders, and tracking delivery rate.",
    keywords: ["fake orders cash on delivery", "reduce fake orders Egypt", "delivery rate ecommerce Egypt"],
    type: "article",
  },
  "/en/blog/confirm-orders-whatsapp-before-shipping": {
    title: "Confirm orders on WhatsApp before shipping: ready messages | Matgarko",
    description:
      "Ready-to-use WhatsApp messages to confirm cash-on-delivery orders before shipping: when to send, what to write, how to follow up, and how to measure the effect.",
    keywords: ["confirm orders on WhatsApp", "cash on delivery order confirmation", "WhatsApp message templates for orders"],
    type: "article",
  },
  "/en/blog/facebook-ads-landing-page-egypt": {
    title: "Facebook ads landing page: what makes it sell | Matgarko",
    description:
      "What a landing page needs to sell from Facebook ads with cash on delivery: a clear headline, real photos, a total price, a short form, speed and tracking.",
    keywords: ["Facebook ads landing page", "cash on delivery landing page", "Facebook ads Egypt ecommerce"],
    type: "article",
  },
  "/en/blog/calculate-real-profit-per-order-cod-egypt": {
    title: "Real profit per cash-on-delivery order | Matgarko",
    description:
      "Work out your real profit per cash-on-delivery order: product cost, shipping, returns, ads and platform fees, with a simple worked example and steps.",
    keywords: ["profit per order", "cash on delivery profit", "calculate ecommerce profit Egypt"],
    type: "article",
  },
  "/en/blog/bundle-offers-free-shipping-increase-order-value-egypt": {
    title: "Buy 2 offers and free shipping to raise order value | Matgarko",
    description:
      "Raise order value with buy-2-and-save offers and free shipping on cash on delivery: check your margin, set a free-shipping threshold, and track results.",
    keywords: ["buy 2 save offer", "free shipping threshold", "increase average order value Egypt"],
    type: "article",
  },
  "/en/blog/recover-abandoned-checkouts-cod-egypt": {
    title: "Win back customers who left mid-order | Matgarko",
    description:
      "Win back customers who started an order but did not finish on cash on delivery: find why they leave, message them politely on WhatsApp, and measure honestly.",
    keywords: ["abandoned checkout", "recover abandoned orders", "WhatsApp follow-up Egypt"],
    type: "article",
  },
  "/en/blog/product-photos-with-phone-online-store-egypt": {
    title: "Photograph products with a phone for your store | Matgarko",
    description:
      "Photograph products with your phone for your online store: daylight, a clean background, the angles to cover, and how to prepare and upload photos.",
    keywords: ["product photography phone", "online store product photos", "ecommerce photos Egypt"],
    type: "article",
  },
  "/en/compare": {
    title: "Compare ecommerce platforms for Egypt and MENA | Matgarko",
    description:
      "Compare Matgarko with EasyOrders, Shopify, Salla, and WooCommerce for local pricing, setup complexity, Arabic workflows, and ecommerce operations.",
    keywords: ["compare ecommerce platforms Egypt", "Shopify alternative MENA", "EasyOrders alternative", "WooCommerce alternative Egypt"],
  },
  "/en/compare/easyorders": {
    title: "Matgarko vs EasyOrders | Ecommerce platform comparison",
    description:
      "Compare Matgarko and EasyOrders for merchants in Egypt and MENA across pricing context, setup, local workflows, and launch fit.",
    keywords: ["Matgarko vs EasyOrders", "EasyOrders alternative", "ecommerce platform Egypt comparison"],
  },
  "/en/compare/shopify": {
    title: "Shopify alternative for Egypt and MENA | Matgarko",
    description:
      "Compare Matgarko and Shopify for merchants who need Arabic-first workflows, EGP pricing, and a simpler local ecommerce launch path.",
    keywords: ["Shopify alternative Egypt", "Shopify alternative MENA", "Matgarko vs Shopify", "Arabic Shopify alternative"],
  },
  "/en/compare/salla": {
    title: "Salla alternative for Egypt-focused merchants | Matgarko",
    description:
      "Compare Matgarko and Salla for merchants who need Egypt-first workflows, EGP pricing, and practical Arabic ecommerce setup.",
    keywords: ["Salla alternative Egypt", "Matgarko vs Salla", "ecommerce platform Gulf Egypt", "Arabic ecommerce platform"],
  },
  "/en/compare/woocommerce": {
    title: "WooCommerce alternative without hosting or plugins | Matgarko",
    description:
      "Compare Matgarko and WooCommerce for merchants who want hosted no-code ecommerce instead of WordPress hosting, plugin maintenance, and developer setup.",
    keywords: ["WooCommerce alternative Egypt", "Matgarko vs WooCommerce", "hosted ecommerce platform", "no-code ecommerce Egypt"],
  },
};

export const englishOrderedPaths = [
  "/en/download",
  "/en",
  "/en/solutions",
  "/en/themes",
  "/en/landing-pages",
  "/en/integrations",
  "/en/getting-started",
  "/en/pricing",
  "/en/about",
  "/en/contact",
  "/en/register",
  "/en/login",
  "/en/terms",
  "/en/privacy",
  "/en/store/restaurants",
  "/en/store/clothing",
  "/en/store/electronics",
  "/en/store/cosmetics",
  "/en/store/furniture",
  "/en/blog",
  "/en/blog/how-to-create-online-store-egypt",
  "/en/blog/cost-of-online-store-egypt-2026",
  "/en/blog/best-ecommerce-platform-egypt",
  "/en/blog/free-online-store-pros-cons",
  "/en/blog/reduce-fake-cod-orders-egypt",
  "/en/blog/confirm-orders-whatsapp-before-shipping",
  "/en/blog/facebook-ads-landing-page-egypt",
  "/en/blog/calculate-real-profit-per-order-cod-egypt",
  "/en/blog/bundle-offers-free-shipping-increase-order-value-egypt",
  "/en/blog/recover-abandoned-checkouts-cod-egypt",
  "/en/blog/product-photos-with-phone-online-store-egypt",
  "/en/compare",
  "/en/compare/easyorders",
  "/en/compare/shopify",
  "/en/compare/salla",
  "/en/compare/woocommerce",
];
