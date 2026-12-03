import { FaqList } from "@/components/FaqList";
import { PhoneShot, PhoneShots } from "@/components/PhoneShots";
import { CTA } from "@/components/CTA";
import { landingPagesContent } from "@/data/landingPages";
import { SIGNUP_URL } from "@/data/pricing";
import { localizePath, type AppLanguage } from "@/lib/i18n";
import { ArrowRight, CheckCircle2, Copy, FilePlus2, History, Images, MousePointerClick, Palette, Pause, PencilLine } from "lucide-react";
import { Link } from "react-router-dom";

const otherWays = [Images, Copy, FilePlus2];
const safety = [PencilLine, History, Pause];

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
          <CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** «صفحات الهبوط»: what a merchant gets, with the real screens, and the way to make one. */
export function LandingPagesPage({ language = "ar" }: { language?: AppLanguage }) {
  const t = landingPagesContent[language];
  const isEnglish = language === "en";
  return (
    <div className="bg-white text-start" dir={isEnglish ? "ltr" : "rtl"}>
      <section className="page-hero">
        <div className="container-x grid items-center gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="text-center lg:text-start">
            <div className="section-kicker mb-5">
              <MousePointerClick className="h-4 w-4" aria-hidden="true" />
              {t.hero.kicker}
            </div>
            <h1 className="page-title mb-5 text-balance lg:mx-0">{t.hero.title}</h1>
            <p className="page-lead lg:mx-0">{t.hero.lead}</p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href={isEnglish ? localizePath(SIGNUP_URL, language) : SIGNUP_URL} className="btn btn-primary w-full sm:w-auto">
                {t.hero.cta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>
              <Link to={isEnglish ? "/en/pricing" : "/learn/landing-pages"} className="btn btn-secondary w-full sm:w-auto">
                {t.hero.guide}
              </Link>
            </div>
            <p className="mt-4 text-sm font-bold leading-7 text-emerald-700">{t.hero.free}</p>
          </div>
          <PhoneShots shots={t.hero.shots} first itemClassName="lg:w-[215px]" />
        </div>
      </section>

      <section className="overflow-hidden py-12 sm:py-16" aria-labelledby="ready-title">
        <div className="container-x">
          <h2 id="ready-title" className="section-title text-balance text-center">{t.ready.title}</h2>
          <p className="section-lead mx-auto mt-3 max-w-2xl text-center">{t.ready.lead}</p>
          <div className="mt-9">
            <PhoneShots shots={t.ready.shots} itemClassName="lg:w-[250px]" />
          </div>
          <h3 className="mt-12 text-center text-lg font-extrabold text-gray-900 font-heading sm:text-xl">{t.ready.othersTitle}</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {t.ready.others.map((way, index) => {
              const Icon = otherWays[index];
              return (
                <article key={way.title} className="card flex gap-3.5 p-5 md:block md:p-6">
                  <span className="icon-tile h-11 w-11 shrink-0"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <h4 className="text-base font-extrabold leading-8 text-gray-900 font-heading md:mt-4">{way.title}</h4>
                    <p className="mt-0.5 text-sm leading-7 text-gray-600">{way.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-soft overflow-hidden py-12 sm:py-16" aria-labelledby="steps-title">
        <div className="container-x">
          <h2 id="steps-title" className="section-title text-balance text-center">{t.steps.title}</h2>
          <p className="section-lead mx-auto mt-3 max-w-2xl text-center">{t.steps.lead}</p>
          <ol className="scrollbar-none -mx-4 mt-9 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
            {t.steps.items.map((step, index) => (
              <li key={step.title} className="w-[215px] shrink-0 snap-start sm:w-[230px] lg:w-auto">
                <PhoneShot shot={step.shot} />
                <h3 className="mt-4 flex items-center gap-2 text-base font-extrabold leading-7 text-gray-900 font-heading">
                  <span className="num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">{index + 1}</span>
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-7 text-gray-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="overflow-hidden py-12 sm:py-16" aria-labelledby="shopper-title">
        <div className="container-x grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <h2 id="shopper-title" className="section-title text-balance">{t.shopper.title}</h2>
            <p className="section-lead mt-3">{t.shopper.lead}</p>
            <Points items={t.shopper.points} />
          </div>
          <PhoneShots shots={t.shopper.shots} />
        </div>
      </section>

      <section className="band-soft overflow-hidden py-12 sm:py-16" aria-labelledby="parts-title">
        <div className="container-x">
          <h2 id="parts-title" className="section-title text-balance text-center">{t.parts.title}</h2>
          <p className="section-lead mx-auto mt-3 max-w-2xl text-center">{t.parts.lead}</p>
          <ul className="mx-auto mt-7 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {t.parts.items.map((part) => (
              <li key={part} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-gray-700 shadow-[0_0_0_1px_#e3e8e7]">{part}</li>
            ))}
          </ul>
          <div className="mt-10 grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-14">
            <PhoneShots shots={t.parts.shots} />
            <div className="flex items-start gap-4 rounded-3xl bg-white p-5 shadow-[0_0_0_1px_#e3e8e7] sm:p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sun-100 text-sun-700"><Palette className="h-6 w-6" aria-hidden="true" /></span>
              <div className="min-w-0">
                <h3 className="text-base font-extrabold leading-8 text-gray-900 font-heading sm:text-lg">{t.parts.look.title}</h3>
                <p className="mt-1 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">{t.parts.look.text}</p>
              </div>
            </div>
          </div>
          <figure className="mx-auto mt-12 max-w-5xl">
            <img
              src="/landing-pages/editor-desktop.webp"
              alt={t.parts.desktopAlt}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl shadow-[0_0_0_1px_#e3e8e7,0_24px_50px_-30px_rgba(10,33,30,0.5)]"
            />
            <figcaption className="mt-3 text-center text-sm leading-7 text-gray-500">{t.parts.desktopNote}</figcaption>
          </figure>
        </div>
      </section>

      <section className="overflow-hidden py-12 sm:py-16" aria-labelledby="results-title">
        <div className="container-x grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <h2 id="results-title" className="section-title text-balance">{t.results.title}</h2>
            <p className="section-lead mt-3">{t.results.lead}</p>
            <Points items={t.results.points} />
          </div>
          <div className="text-center">
            <PhoneShot shot={t.results.shot} className="mx-auto w-[270px] max-w-full sm:w-[300px]" />
            <p className="mt-3 text-xs leading-6 text-gray-400">{t.results.note}</p>
          </div>
        </div>

        <div className="container-x mt-12">
          <h2 className="text-center text-xl font-extrabold text-gray-900 font-heading sm:text-2xl">{t.safe.title}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {t.safe.items.map((item, index) => {
              const Icon = safety[index];
              return (
                <article key={item.title} className="card flex gap-3.5 p-5 md:block md:p-6">
                  <span className="icon-tile h-11 w-11 shrink-0"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold leading-8 text-gray-900 font-heading md:mt-4">{item.title}</h3>
                    <p className="mt-0.5 text-sm leading-7 text-gray-600">{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-soft py-12 sm:py-16" aria-labelledby="landing-faq-title">
        <div className="container-x max-w-3xl">
          <h2 id="landing-faq-title" className="section-title text-balance text-center">{t.faq.title}</h2>
          <FaqList className="mt-8" items={t.faq.items} />
          <p className="mt-6 text-center text-xs text-gray-400">{t.demo}</p>
        </div>
      </section>

      <CTA language={language} />
    </div>
  );
}
