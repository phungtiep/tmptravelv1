import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { DESTINATIONS, PRODUCTS, filterProducts } from "@/lib/data/products";
import { SITE_URL, type Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";

/** Tours listing is dynamic (search params) — stream the results shell. */
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "vi" ? "Tour & hoạt động" : "Tours & activities",
    description:
      locale === "vi"
        ? "Đặt tour Mũi Né, Củ Chi, Miền Tây, Đà Lạt, Nha Trang và xe riêng có tài xế — TMP Travel."
        : "Book Mui Ne, Cu Chi, Mekong Delta, Da Lat and Nha Trang tours, plus private cars — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/tours` },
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
  return `/${loc}/tours${qs ? `?${qs}` : ""}`;
}

export default function ToursPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Sp>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12">Loading…</div>}>
      <ToursResults params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ToursResults({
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
  const destination = typeof sp.destination === "string" ? sp.destination : "all";
  const duration = typeof sp.duration === "string" ? sp.duration : "all";
  const sort = (typeof sp.sort === "string" ? sp.sort : "popular") as
    | "popular"
    | "price_asc"
    | "price_desc";
  const maxPrice = typeof sp.maxPrice === "string" ? Number(sp.maxPrice) : undefined;

  const results = filterProducts({
    query: q,
    category,
    destination,
    duration,
    maxPrice: Number.isFinite(maxPrice) ? maxPrice : undefined,
    sort,
  });

  const dest = DESTINATIONS.find((d) => d.id === destination);
  const hasFilter =
    category !== "all" || destination !== "all" || duration !== "all" || maxPrice !== undefined || q !== "";

  const linkCls = (active: boolean) =>
    `block rounded-lg px-3 py-2 text-sm font-medium transition ${
      active ? "bg-brand-600 font-bold text-white" : "text-gray-700 hover:bg-brand-50 hover:text-brand-700"
    }`;

  const categories: { id: string; label: string; count: number }[] = [
    { id: "all", label: t(loc, "all"), count: PRODUCTS.length },
    { id: "tour", label: loc === "vi" ? "Tour" : "Tour", count: PRODUCTS.filter((p) => p.category === "tour").length },
    { id: "activity", label: loc === "vi" ? "Hoạt động" : "Activity", count: PRODUCTS.filter((p) => p.category === "activity").length },
    { id: "attraction", label: loc === "vi" ? "Vé tham quan" : "Attraction", count: PRODUCTS.filter((p) => p.category === "attraction").length },
  ];

  const durations = [
    { id: "all", label: t(loc, "all") },
    { id: "short", label: loc === "vi" ? "Dưới nửa ngày" : "Under half a day" },
    { id: "half", label: t(loc, "half_day") },
    { id: "full", label: t(loc, "full_day") },
    { id: "multi", label: t(loc, "multi_day") },
  ];

  const priceSteps = [
    { id: undefined, label: t(loc, "all"), value: undefined as number | undefined },
    { id: "1000000", label: "≤ 1.000.000đ", value: 1000000 },
    { id: "2000000", label: "≤ 2.000.000đ", value: 2000000 },
    { id: "3500000", label: "≤ 3.500.000đ", value: 3500000 },
  ];

  const sidebar = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-900">
          {loc === "vi" ? "Danh mục" : "Category"}
        </h3>
        <div className="space-y-1">
          {categories.map((c) => (
            <Link key={c.id} href={href(loc, sp, { category: c.id })} className={linkCls(category === c.id)}>
              <span className="flex justify-between">
                <span>{c.label}</span>
                <span className={category === c.id ? "text-white/80" : "text-gray-400"}>{c.count}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-900">
          {loc === "vi" ? "Điểm đến" : "Destination"}
        </h3>
        <div className="space-y-1">
          <Link href={href(loc, sp, { destination: undefined })} className={linkCls(destination === "all")}>
            {t(loc, "all")}
          </Link>
          {DESTINATIONS.map((d) => (
            <Link key={d.id} href={href(loc, sp, { destination: d.id })} className={linkCls(destination === d.id)}>
              <span className="flex justify-between">
                <span>{loc === "vi" ? d.nameVi : d.nameEn}</span>
                <span className={destination === d.id ? "text-white/80" : "text-gray-400"}>
                  {PRODUCTS.filter((p) => p.destinationId === d.id).length}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-900">{t(loc, "duration")}</h3>
        <div className="space-y-1">
          {durations.map((d) => (
            <Link key={d.id} href={href(loc, sp, { duration: d.id })} className={linkCls(duration === d.id)}>
              {d.label}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-900">{t(loc, "max_price")} (VND)</h3>
        <div className="space-y-1">
          {priceSteps.map((s) => (
            <Link
              key={s.id ?? "all"}
              href={href(loc, sp, { maxPrice: s.id })}
              className={linkCls(maxPrice === s.value || (s.value === undefined && maxPrice === undefined))}
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>
      {hasFilter ? (
        <Link
          href={`/${loc}/tours`}
          className="block rounded-full border border-gray-300 px-4 py-2 text-center text-sm font-bold text-gray-700 hover:bg-gray-50"
        >
          {t(loc, "clear_filters")}
        </Link>
      ) : null}
    </div>
  );

  const sortPills: { id: string; label: string }[] = [
    { id: "popular", label: loc === "vi" ? "Phổ biến" : "Most popular" },
    { id: "price_asc", label: loc === "vi" ? "Giá thấp → cao" : "Price: low to high" },
    { id: "price_desc", label: loc === "vi" ? "Giá cao → thấp" : "Price: high to low" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
        <a href={`/${loc}`} className="hover:text-brand-600">TMP Travel</a>
        {" / "}
        <span className="font-semibold text-gray-800">{t(loc, "nav_tours")}</span>
      </nav>
      <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
        {q
          ? `${loc === "vi" ? "Kết quả cho" : "Results for"} “${q}”`
          : dest
            ? (loc === "vi" ? dest.nameVi : dest.nameEn)
            : t(loc, "nav_tours")}
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        {results.length} {loc === "vi" ? "dịch vụ" : "services"} · {t(loc, "demo_badge")}
      </p>

      {/* Mobile filters */}
      <details className="mt-5 rounded-2xl border bg-white p-4 shadow-sm lg:hidden">
        <summary className="cursor-pointer text-sm font-bold text-gray-900">
          {t(loc, "filters")} ({results.length})
        </summary>
        <div className="mt-4">{sidebar}</div>
      </details>

      <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <h2 className="mb-4 text-base font-extrabold text-gray-900">{t(loc, "filters")}</h2>
            {sidebar}
          </div>
        </aside>

        <div>
          {/* Sort bar */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3 py-2.5 shadow-sm">
            <span className="text-sm font-semibold text-gray-700">
              {results.length} {loc === "vi" ? "kết quả" : "results"}
            </span>
            <span className="ml-auto flex flex-wrap gap-1.5">
              {sortPills.map((s) => (
                <Link
                  key={s.id}
                  href={href(loc, sp, { sort: s.id })}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    sort === s.id ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </span>
          </div>

          {results.length === 0 ? (
            <div className="mt-6 rounded-2xl border bg-white p-10 text-center shadow-sm">
              <p className="text-lg font-bold text-gray-900">
                {loc === "vi" ? "Không tìm thấy dịch vụ phù hợp" : "No matching services"}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {loc === "vi" ? "Thử từ khóa hoặc bộ lọc khác." : "Try a different keyword or filter."}
              </p>
              <Link
                href={`/${loc}/tours`}
                className="mt-4 inline-block rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
              >
                {t(loc, "clear_filters")}
              </Link>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} locale={loc} />
              ))}
            </div>
          )}
          <p className="mt-6 text-xs text-gray-500">{t(loc, "demo_note")}</p>
        </div>
      </div>
    </div>
  );
}
