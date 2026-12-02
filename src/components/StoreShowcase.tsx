import { homeContent } from "@/data/home";
import { showcaseStores } from "@/data/stores";
import type { AppLanguage } from "@/lib/i18n";

export function StoreShowcase({ language }: { language: AppLanguage }) {
  const t = homeContent[language].stores;

  return (
    <section className="bg-white py-10 sm:py-14" aria-labelledby="stores-title">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="stores-title" className="text-lg font-extrabold leading-8 text-gray-900 font-heading sm:text-2xl sm:leading-10">{t.title}</h2>
          <p className="mt-1.5 text-sm leading-7 text-gray-600 sm:text-base">{t.lead}</p>
        </div>

        {/* Phones scroll the stores sideways so the section stays one row tall. */}
        <ul className="scrollbar-none -mx-4 mt-6 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 pt-1 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6">
          {showcaseStores.map((store) => (
            <li key={store.url} className="w-[11.5rem] shrink-0 snap-start sm:w-auto">
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-full overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_#e3e8e7] transition hover:-translate-y-1 hover:shadow-[0_0_0_1px_#abd6cc,0_14px_30px_-20px_rgba(14,90,82,0.45)]"
              >
                <span className="relative block">
                  <img
                    src={`/stores/${store.key}.webp`}
                    alt=""
                    width={480}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[4/5] w-full border-b border-gray-100 bg-gray-50 object-cover object-top"
                  />
                  {store.productsOver && (
                    <span className="absolute bottom-2 start-2 rounded-full bg-gray-950/80 px-2.5 py-0.5 text-[11px] font-bold leading-5 text-white">{t.productsOver(store.productsOver)}</span>
                  )}
                </span>
                <span className="block px-3 py-2.5 text-start">
                  <span className="block truncate text-sm font-extrabold leading-6 text-gray-900">{store.name[language]}</span>
                  <span className="block truncate text-xs leading-5 text-gray-500">{store.category[language]}</span>
                </span>
                <span className="sr-only">{t.opensNewTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
