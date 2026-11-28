import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import GuideCard from "@/components/GuideCard";
import { GUIDES, GUIDE_CATEGORIES } from "@/lib/data/guides";
import { SITE_URL, type Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";

/** Guides listing is dynamic (search params) — stream the results shell. */
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "vi" ? "Kinh nghiệm du lịch" : "Travel Guides",
    description:
      locale === "vi"
        ? "Kinh nghiệm du lịch Việt Nam do TMP Travel viết: Mũi Né, Củ Chi – Tây Ninh, Miền Tây, Đà Lạt, Nha Trang, Vũng Tàu, Hà Nội, Hạ Long, Sa Pa, Hội An."
        : "Vietnam travel guides written by TMP Travel: Mui Ne, Cu Chi – Tay Ninh, Mekong Delta, Da Lat, Nha Trang, Vung Tau, Hanoi, Ha Long, Sa Pa, Hoi An.",
    alternates: { canonical: `${SITE_URL}/${locale}/guides` },
  };
}

type Sp = Record<string, string | string[] | undefined>;

function href(loc: Locale, sp: Sp, patch: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string" && v !== "") params.set(k, v);
  }
  for (const [k, v] of Object.entries(patch)) {
    if (v === undefined || v === "" || v === "all") params.delete(k);
    else params.set(k, v);
  }
  const qs = params.toString();
  return `/${loc}/guides${qs ? `?${qs}` : ""}`;
}

export default async function GuidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Sp>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  const loc = locale as Locale;
  const q = typeof sp.q === "string" ? sp.q : "";
  const category = typeof sp.category === "string" ? sp.category : "all";

  const results = GUIDES.filter((g) => {
    if (category !== "all" && g.category !== category) return false;
    if (!q.trim()) return true;
    const hay = [
      g.titleEn, g.titleVi, g.excerptEn, g.excerptVi,
      g.destinationEn, g.destinationVi, g.slug,
    ].join(" ").toLowerCase();
    return hay.includes(q.trim().toLowerCase());
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
        <Link href={`/${loc}`} className="hover:text-brand-600">TMP Travel</Link>
        {" / "}
        <span className="font-semibold text-gray-800">{t(loc, "nav_guides")}</span>
      </nav>
      <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
        {t(loc, "guides_title")}
      </h1>
      <p className="mt-1 max-w-2xl text-sm text-gray-600 sm:text-base">{t(loc, "guides_subtitle")}</p>

      {/* Search */}
      <form method="get" action={`/${loc}/guides`} className="mt-5 flex max-w-xl items-center">
        <label className="relative w-full">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            name="q"
            defaultValue={q}
            placeholder={t(loc, "guides_search_placeholder")}
            className="w-full rounded-full border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </label>
        {category !== "all" ? <input type="hidden" name="category" value={category} /> : null}
        <button
          type="submit"
          className="ml-2 shrink-0 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
        >
          {t(loc, "search_button")}
        </button>
      </form>

      {/* Category chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {[{ id: "all", en: t(loc, "all"), vi: t(loc, "all") }, ...GUIDE_CATEGORIES].map((c) => {
          const active = category === c.id;
          return (
            <Link
              key={c.id}
              href={href(loc, sp, { category: c.id })}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                active
                  ? "bg-brand-600 text-white shadow-sm"
                  : "border border-gray-300 bg-white text-gray-700 hover:border-brand-300 hover:text-brand-700"
              }`}
            >
              {loc === "vi" ? c.vi : c.en}
              {c.id !== "all" ? (
                <span className={active ? "ml-1 text-white/80" : "ml-1 text-gray-400"}>
                  {GUIDES.filter((g) => g.category === c.id).length}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-gray-600">
        {results.length} {loc === "vi" ? "bài viết" : "guides"}
      </p>

      {results.length === 0 ? (
        <div className="mt-4 rounded-2xl border bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-bold text-gray-900">{t(loc, "guides_no_results")}</p>
          <p className="mt-1 text-sm text-gray-600">{t(loc, "guides_no_results_hint")}</p>
          <Link
            href={`/${loc}/guides`}
            className="mt-4 inline-block rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
          >
            {t(loc, "clear_filters")}
          </Link>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((g) => (
            <GuideCard key={g.id} guide={g} locale={loc} />
          ))}
        </div>
      )}
    </div>
  );
}
