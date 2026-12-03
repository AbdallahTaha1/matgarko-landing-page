import { SIGNUP_URL } from "@/data/pricing";
import { alternateLanguagePath, languageFromPath, localizeFor } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useRememberedStore } from "@/lib/storeAccess";
import { Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

/** `menuOnly` items are in the phone menu; the row on wide screens has room for six beside the buttons. */
type NavItem = { path: string; ar: string; en: string; arabicOnly?: boolean; menuOnly?: boolean };

const navItems: NavItem[] = [
  { path: "/solutions", ar: "الحلول", en: "Solutions" },
  { path: "/themes", ar: "تصميم المتجر", en: "Store design" },
  { path: "/landing-pages", ar: "صفحات الهبوط", en: "Landing pages", menuOnly: true },
  { path: "/integrations", ar: "الدفع والشحن", en: "Payment and shipping" },
  { path: "/getting-started", ar: "خطوات البدء", en: "Getting started" },
  { path: "/learn", ar: "مركز التعلّم", en: "Learn", arabicOnly: true },
  { path: "/pricing", ar: "الأسعار", en: "Pricing" },
];

const mobileExtraItems: NavItem[] = [
  { path: "/blog", ar: "المدونة", en: "Blog" },
  { path: "/contact", ar: "تواصل معنا", en: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const language = languageFromPath(pathname);
  const isEnglish = language === "en";
  const store = useRememberedStore();
  const brandName = isEnglish ? "Matgarko" : "متجركو";
  const shownNavItems = navItems.filter((item) => !item.arabicOnly || !isEnglish);
  const signupLabel = store ? (isEnglish ? 'Dashboard' : 'لوحة التحكم') : (isEnglish ? "Start free" : "أنشئ متجرك مجاناً");
  const primaryUrl = store?.adminUrl || localizeFor(SIGNUP_URL, pathname);
  const loginLabel = isEnglish ? "My store" : "ادخل متجرك";
  // On the signup page itself the header's signup button only points back to the same form.
  const showPrimary = !!store || !/^\/((en|ar-[a-z]{2})\/)?register\/?$/.test(pathname);
  const languageLabel = isEnglish ? "العربية" : "English";
  const menuLabel = isEnglish ? (isOpen ? "Close menu" : "Open menu") : isOpen ? "إغلاق القائمة" : "فتح القائمة";
  const navLabel = isEnglish ? "Main navigation" : "القائمة الرئيسية";

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const isActive = (path: string) => {
    const localized = localizeFor(path, pathname);
    return pathname === localized || pathname.startsWith(`${localized}/`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md" dir={isEnglish ? "ltr" : "rtl"}>
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link to={localizeFor("/", pathname)} className="flex shrink-0 items-center gap-2" aria-label={brandName}>
          <img src={logo} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
          <span className="hidden text-xl font-extrabold text-emerald-600 font-heading min-[360px]:inline">{brandName}</span>
        </Link>

        <nav aria-label={navLabel} className="hidden items-center gap-1 xl:flex">
          {shownNavItems.filter((item) => !item.menuOnly).map((item) => (
            <Link
              key={item.path}
              to={localizeFor(item.path, pathname)}
              aria-current={isActive(item.path) ? "page" : undefined}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition-colors hover:bg-gray-100 hover:text-gray-900",
                isActive(item.path) ? "bg-emerald-50 text-emerald-700" : "text-gray-700",
              )}
            >
              {item[language]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <Link
            to={alternateLanguagePath(pathname)}
            hrefLang={isEnglish ? "ar" : "en"}
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            {languageLabel}
          </Link>
          <Link to={localizeFor('/login', pathname)} className="btn btn-secondary min-h-10 whitespace-nowrap px-4 text-sm">{loginLabel}</Link>
          {showPrimary && <a href={primaryUrl} className="btn btn-primary min-h-10 whitespace-nowrap px-5 text-sm">
            {signupLabel}
          </a>}
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          {/* New visitors read a lone "ادخل متجرك" here as "start your store", reached the
              store-access page and asked support for a store they never made. Signup is the
              header button on phones; store access stays in the menu and under the hero. */}
          {showPrimary && <a href={primaryUrl} onClick={() => setIsOpen(false)} className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full bg-sun-500 px-4 text-xs font-extrabold text-gray-950 hover:bg-sun-400">{signupLabel}</a>}
          <Link
            to={alternateLanguagePath(pathname)}
            hrefLang={isEnglish ? "ar" : "en"}
            aria-label={languageLabel}
            onClick={() => setIsOpen(false)}
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold text-gray-700 hover:bg-gray-100"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{languageLabel}</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-800 hover:bg-gray-100"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={menuLabel}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav
          id="mobile-menu"
          aria-label={navLabel}
          className="animate-menu-in border-t border-gray-100 bg-white shadow-xl shadow-gray-950/5 xl:hidden"
        >
          <div className="container-x py-3">
            <ul className="divide-y divide-gray-100">
              {[...shownNavItems, ...mobileExtraItems].map((item) => (
                <li key={item.path}>
                  <Link
                    to={localizeFor(item.path, pathname)}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center py-3 text-base font-bold",
                      isActive(item.path) ? "text-emerald-700" : "text-gray-800",
                    )}
                  >
                    {item[language]}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={localizeFor('/login', pathname)} onClick={() => setIsOpen(false)} className="btn btn-secondary mt-3 w-full">
              {loginLabel}
            </Link>
            <a href={primaryUrl} onClick={() => setIsOpen(false)} className="btn btn-primary mt-3 w-full">
              {signupLabel}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
