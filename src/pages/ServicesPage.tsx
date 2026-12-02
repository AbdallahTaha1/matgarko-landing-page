import { useSyncExternalStore } from "react";
import { Check, Clock, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { FaqList } from "@/components/FaqList";
import {
  bundles,
  formatServicePrice,
  serviceFaq,
  serviceMessage,
  services,
  serviceSteps,
  storeFromSearch,
  type ServiceBundle,
  type StoreService,
} from "@/data/services";
import { SIGNUP_URL } from "@/data/pricing";
import { WHATSAPP_URL } from "@/lib/seo";
import { cn } from "@/lib/utils";

const noUpdates = () => () => {};

function AskButton({ service, store, primary }: { service: StoreService; store?: string; primary?: boolean }) {
  return (
    <a
      href={`${WHATSAPP_URL}?text=${encodeURIComponent(serviceMessage(service, store))}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`اطلبها على واتساب: ${service.title}`}
      className={cn("btn mt-5 w-full", primary ? "btn-primary" : "btn-secondary")}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      اطلبها على واتساب
    </a>
  );
}

function Details({ service }: { service: StoreService }) {
  return (
    <div className="flex-1">
      <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-gray-700">
        <Clock className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
        التسليم: {service.days}
      </p>
      <ul className="mt-3 space-y-2">
        {service.includes.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm leading-6 text-gray-600">
            <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BundleCard({ bundle, store }: { bundle: ServiceBundle; store?: string }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm",
        bundle.popular ? "border-emerald-600 ring-1 ring-emerald-600" : "border-gray-200",
      )}
    >
      {bundle.popular && (
        <span className="absolute -top-3 start-6 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold text-white">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          الأنسب للبداية
        </span>
      )}
      <h3 className="text-xl font-extrabold leading-8 text-gray-950 font-heading">{bundle.title}</h3>
      <p className="mt-1 text-sm leading-7 text-gray-600">{bundle.need}</p>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
        <span className="text-3xl font-extrabold text-emerald-700 font-heading">{formatServicePrice(bundle.price)}</span>
        <span className="text-sm text-gray-500">بدل {formatServicePrice(bundle.separately)} لو طلبتهم لوحدهم</span>
      </p>
      <Details service={bundle} />
      <AskButton service={bundle} store={store} primary />
    </article>
  );
}

function ServiceCard({ service, store }: { service: StoreService; store?: string }) {
  return (
    <article className="card flex flex-col p-5">
      <h3 className="text-lg font-extrabold leading-8 text-gray-950 font-heading">{service.title}</h3>
      <p className="mt-1 text-sm leading-7 text-gray-600">{service.need}</p>
      <p className="mt-3 text-2xl font-extrabold text-emerald-700 font-heading">{formatServicePrice(service.price)}</p>
      {service.priceNote && <p className="mt-0.5 text-sm leading-6 text-gray-600">{service.priceNote}</p>}
      <Details service={service} />
      <AskButton service={service} store={store} />
    </article>
  );
}

/** matgarko.com/services: what the team does for a small store, each at a fixed price, asked for on WhatsApp. */
export function ServicesPage() {
  // The page is prerendered without any store; the browser reads the one in its address.
  const store = useSyncExternalStore(noUpdates, () => storeFromSearch(window.location.search), () => undefined);

  return (
    <div dir="rtl" className="bg-white">
      <section className="page-hero text-center">
        <div className="container-x">
          <span className="section-kicker">خدمات متجركو</span>
          <h1 className="page-title mt-4">نجهّز لك متجرك، وإنت ركّز في البيع</h1>
          <p className="page-lead mt-4">
            خدمات بسعر ثابت للتاجر اللي لسه بيبدأ. اختار اللي ناقصك بس.
          </p>
          {store && <p className="mt-4 text-sm font-bold text-emerald-800">متجرك: <span dir="ltr">{store}</span></p>}
        </div>
      </section>

      <section className="section" aria-labelledby="service-bundles">
        <div className="container-x">
          <h2 id="service-bundles" className="section-title text-center">الباقات</h2>
          <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
            {bundles.map((bundle) => <BundleCard key={bundle.id} bundle={bundle} store={store} />)}
          </div>
        </div>
      </section>

      <section className="section border-y border-gray-100 bg-gray-50/60" aria-labelledby="service-list">
        <div className="container-x">
          <h2 id="service-list" className="section-title text-center">أو خدمة واحدة بس</h2>
          <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.id} service={service} store={store} />)}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-7 text-gray-600">
            بنستلم عدد محدود كل أسبوع عشان نلتزم بالميعاد.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="service-steps">
        <div className="container-x max-w-4xl">
          <h2 id="service-steps" className="section-title text-center">بتمشي إزاي؟</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {serviceSteps.map((step, index) => (
              <li key={step.title} className="card p-5">
                <span className="text-xs font-bold text-emerald-700">خطوة {index + 1}</span>
                <h3 className="mt-2 font-extrabold text-gray-950 font-heading">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-gray-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-gray-100">
        <div className="container-x max-w-3xl">
          <h2 className="section-title text-center">أسئلة عن الخدمات</h2>
          <FaqList items={serviceFaq} className="mt-8" />
          <p className="mt-8 text-center text-sm leading-7 text-gray-600">
            لسه ما عندكش متجر؟ <a href={SIGNUP_URL} className="font-bold text-emerald-700 underline">افتحه مجاناً</a>
            {" "}أو شوف <Link to="/learn" className="font-bold text-emerald-700 underline">مركز التعلّم</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
