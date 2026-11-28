"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, Car, Compass, Globe, Landmark, Menu, MessageCircle, Phone, Plane, Search, Ticket, User, X, type LucideIcon } from "lucide-react";
import { BRAND_NAME, HOTLINE_DISPLAY, HOTLINE_TEL, WHATSAPP_URL, type Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";
import { useCurrency } from "./CurrencyProvider";
import { analytics } from "@/lib/analytics";

const NAV: {
  key: string;
  href: (l: Locale) => string;
  icon: LucideIcon;
  /** True when this nav item is the current section. Active = bold navy text + orange underline bar, never a box. */
  isActive: (pathname: string, locale: Locale) => boolean;
}[] = [
  {
    key: "nav_tours",
    href: (l) => `/${l}/tours`,
    icon: Compass,
    isActive: (p, l) => p === `/${l}/tours` || p.startsWith(`/${l}/tours/`),
  },
  { key: "nav_activities", href: (l) => `/${l}/tours?category=activity`, icon: Ticket, isActive: () => false },
  { key: "nav_attractions", href: (l) => `/${l}/tours?category=attraction`, icon: Landmark, isActive: () => false },
  {
    key: "nav_private_car",
    href: (l) => `/${l}/private-car`,
    icon: Car,
    isActive: (p, l) => p.startsWith(`/${l}/private-car`),
  },
  {
    key: "nav_airport",
    href: (l) => `/${l}/airport-transfer`,
    icon: Plane,
    isActive: (p, l) => p.startsWith(`/${l}/airport-transfer`),
  },
  { key: "nav_guides",
    href: (l) => `/${l}/guides`,
    icon: BookOpen,
    isActive: (p, l) => p.startsWith(`/${l}/guides`),
  },
];

const POPULAR_SEARCHES = [
  { label: "Jeep Tour Mũi Né", q: "Jeep" },
  { label: "Củ Chi", q: "Củ Chi" },
  { label: "Mekong", q: "Mekong" },
];

export default function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const otherLocale: Locale = locale === "en" ? "vi" : "en";
  const switchedPath = pathname
    ? pathname.replace(/^\/(en|vi)/, `/${otherLocale}`)
    : `/${otherLocale}`;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      analytics.search(q.trim());
      router.push(`/${locale}/tours?q=${encodeURIComponent(q.trim())}`);
      setSearchOpen(false);
      setOpen(false);
    }
  };

  const navLinkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1.5 whitespace-nowrap px-0.5 py-2 text-sm transition after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:rounded-full after:bg-cta-500 after:transition-all after:duration-300 ${
      active
        ? "font-extrabold text-brand-800 after:opacity-100"
        : "font-semibold text-gray-600 after:scale-x-0 after:opacity-0 hover:text-brand-800 hover:after:scale-x-100 hover:after:opacity-100"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_30px_rgba(10,61,145,0.12)]" : "shadow-[0_1px_0_rgba(10,61,145,0.08)]"
      }`}
    >
      {/* Utility strip — deep navy: hotline left, account tools right. Keeps the main bar clean. */}
      <div className="bg-brand-800 text-white">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs">
          <a
            href={HOTLINE_TEL}
            onClick={() => analytics.clickCall()}
            className="flex items-center gap-1.5 font-bold tracking-wide"
          >
            <Phone className="h-3.5 w-3.5" /> {HOTLINE_DISPLAY}
            <span className="hidden font-medium text-white/70 sm:inline">
              · {t(locale, "support_247")}
            </span>
          </a>
          <div className="flex items-center gap-3 font-semibold">
            <button
              onClick={() => setCurrency(currency === "VND" ? "USD" : "VND")}
              className="hidden transition hover:text-white/80 sm:block"
              aria-label="Switch currency"
            >
              {currency} ▾
            </button>
            <span className="hidden h-3 w-px bg-white/25 sm:block" />
            <Link href={switchedPath} className="flex items-center gap-1 transition hover:text-white/80">
              <Globe className="h-3.5 w-3.5" /> {locale === "en" ? "Tiếng Việt" : "English"}
            </Link>
            <span className="hidden h-3 w-px bg-white/25 sm:block" />
            <Link
              href={`/${locale}/account/bookings`}
              className="hidden transition hover:text-white/80 md:block"
            >
              {t(locale, "nav_my_bookings")}
            </Link>
            <span className="hidden h-3 w-px bg-white/25 md:block" />
            <Link
              href={`/${locale}/account`}
              className="flex items-center gap-1 transition hover:text-white/80"
            >
              <User className="h-3.5 w-3.5" /> {t(locale, "nav_login")}
            </Link>
          </div>
        </div>
      </div>

      {/* Main bar — logo, nav, search icon, WhatsApp, Book now. No search bar here: search lives in the hero. */}
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3">
        <button
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link href={`/${locale}`} className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 text-xl font-black text-white shadow-lg shadow-brand-600/30">
            T
          </span>
          <span className="text-[19px] font-black leading-none tracking-tight">
            <span className="text-brand-800">TMP</span>{" "}
            <span className="text-cta-600">Travel</span>
          </span>
        </Link>

        <nav className="mx-auto hidden items-center gap-3 xl:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href(locale)}
              aria-current={item.isActive(pathname ?? "", locale) ? "page" : undefined}
              className={navLinkClass(item.isActive(pathname ?? "", locale))}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {t(locale, item.key)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 xl:ml-0">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
            className={`shrink-0 rounded-full p-2.5 transition ${
              searchOpen
                ? "bg-brand-50 text-brand-700"
                : "text-gray-700 hover:bg-gray-100 hover:text-brand-700"
            }`}
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.clickWhatsapp()}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#25d366] px-3.5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1eb856] hover:shadow-md lg:flex"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <Link
            href={`/${locale}/tours`}
            className="shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-cta-500 to-cta-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-cta-500/30 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cta-500/40 sm:px-5"
          >
            {t(locale, "nav_book_now")}
          </Link>
        </div>
      </div>

      {/* Expanding search panel — the only header search. Hero keeps the big search. */}
      {searchOpen ? (
        <div className="border-t border-gray-100 bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <form onSubmit={submitSearch} className="flex items-center gap-3">
              <Search className="h-5 w-5 shrink-0 text-brand-600" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t(locale, "search_placeholder")}
                className="w-full bg-transparent text-base font-medium text-gray-900 outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-brand-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-600"
              >
                {t(locale, "search_button")}
              </button>
            </form>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-gray-400">{t(locale, "popular_searches")}:</span>
              {POPULAR_SEARCHES.map((s) => (
                <button
                  key={s.q}
                  onClick={() => {
                    analytics.search(s.q);
                    router.push(`/${locale}/tours?q=${encodeURIComponent(s.q)}`);
                    setSearchOpen(false);
                  }}
                  className="rounded-full bg-gray-100 px-3 py-1.5 font-semibold text-gray-700 transition hover:bg-brand-50 hover:text-brand-700"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile menu — plain text rows, active = orange left bar, no pills. */}
      {open ? (
        <div className="border-t border-gray-100 bg-white px-4 py-3 xl:hidden">
          <div className="mb-2 flex items-center gap-2">
            <button
              onClick={() => setCurrency(currency === "VND" ? "USD" : "VND")}
              className="rounded-full border border-gray-200 px-3.5 py-2 text-xs font-bold text-gray-700"
              aria-label="Switch currency"
            >
              {currency}
            </button>
            <Link
              href={switchedPath}
              onClick={() => setOpen(false)}
              className="flex items-center gap-1 rounded-full border border-gray-200 px-3.5 py-2 text-xs font-bold text-gray-700"
            >
              <Globe className="h-3.5 w-3.5" /> {locale === "en" ? "Tiếng Việt" : "English"}
            </Link>
          </div>
          <nav className="grid" aria-label="Mobile">
            {NAV.map((item) => {
              const active = item.isActive(pathname ?? "", locale);
              return (
                <Link
                  key={item.key}
                  href={item.href(locale)}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 border-l-[3px] py-2.5 pl-3 text-[15px] transition ${
                    active
                      ? "border-cta-500 font-extrabold text-brand-800"
                      : "border-transparent font-semibold text-gray-700 hover:text-brand-700"
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {t(locale, item.key)}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25d366] px-4 py-2.5 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <Link
              href={`/${locale}/tours`}
              onClick={() => setOpen(false)}
              className="flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-cta-500 to-cta-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-cta-500/30"
            >
              {t(locale, "nav_book_now")}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
