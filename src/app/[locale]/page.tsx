import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bus, Car, Clock, Landmark, MapPin, MessageCircle, Phone, Plane, ShieldCheck, Sparkles, Ticket } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import SearchBar from "@/components/SearchBar";
import ProductCard from "@/components/ProductCard";
import GuideCard from "@/components/GuideCard";
import { GUIDES } from "@/lib/data/guides";
import { SectionTitle, Badge } from "@/components/ui";
import { Price } from "@/components/CurrencyProvider";
import { CAR_ROUTES, DESTINATIONS, PRODUCTS, PROMOTIONS, VEHICLES } from "@/lib/data/products";
import { HOTLINE_DISPLAY, HOTLINE_TEL, WHATSAPP_URL, type Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";
import { formatPrice } from "@/lib/format";

export const instant = false;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const featured = PRODUCTS.filter((p) => p.featured);
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);
  const attractions = PRODUCTS.filter((p) => p.category === "activity" || p.category === "attraction");
  const carRoutes = CAR_ROUTES;

  const categories = [
    { icon: Landmark, label: t(loc, "nav_tours"), href: `/${loc}/tours`, desc: loc === "vi" ? "Tour trong ngày & nhiều ngày" : "Day & multi-day tours" },
    { icon: Sparkles, label: t(loc, "nav_activities"), href: `/${loc}/tours?category=activity`, desc: loc === "vi" ? "Trải nghiệm địa phương" : "Local experiences" },
    { icon: Ticket, label: t(loc, "nav_attractions"), href: `/${loc}/tours?category=attraction`, desc: loc === "vi" ? "Vé tham quan & vui chơi" : "Tickets & attractions" },
    { icon: Car, label: t(loc, "nav_private_car"), href: `/${loc}/private-car`, desc: loc === "vi" ? "Xe riêng có tài xế" : "Private car with driver" },
    { icon: Plane, label: t(loc, "nav_airport"), href: `/${loc}/airport-transfer`, desc: loc === "vi" ? "Đón sân bay đúng giờ" : "On-time airport pickup" },
    { icon: Bus, label: loc === "vi" ? "Xe đoàn" : "Group vehicles", href: `/${loc}/private-car`, desc: loc === "vi" ? "16 – 45 chỗ" : "16 – 45 seats" },
  ];

  const popularSearches = [
    { label: loc === "vi" ? "Mũi Né" : "Mui Ne", href: `/${loc}/tours?q=${encodeURIComponent(loc === "vi" ? "Mũi Né" : "Mui Ne")}` },
    { label: loc === "vi" ? "Củ Chi" : "Cu Chi", href: `/${loc}/tours?q=${encodeURIComponent("Cu Chi")}` },
    { label: loc === "vi" ? "Miền Tây" : "Mekong", href: `/${loc}/tours?q=${encodeURIComponent("Mekong")}` },
    { label: loc === "vi" ? "Đưa đón sân bay" : "Airport transfer", href: `/${loc}/airport-transfer` },
  ];

  const trustItems = [
    { icon: Phone, title: t(loc, "trust_hotline"), desc: HOTLINE_DISPLAY },
    { icon: MessageCircle, title: "WhatsApp", desc: loc === "vi" ? "Trả lời nhanh" : "Fast replies" },
    { icon: ShieldCheck, title: t(loc, "trust_pay_after"), desc: loc === "vi" ? "Không cần đặt cọc" : "No deposit needed" },
    { icon: Clock, title: t(loc, "trust_cancel"), desc: loc === "vi" ? "Đặt trước hoặc đặt gấp" : "Book ahead or last minute" },
  ];

  return (
    <div>
      {/* Hero — search overlaid on the image. min-h (not fixed h): on mobile
          the stacked content (badge + 4-line H1 + subtitle + 5-row search
          card) is taller than 560px; a fixed height with justify-center
          pushed the H1's first line out of the top and spilled the hotline
          line over the category cards below. */}
      <section className="relative">
        <div className="relative min-h-[560px] w-full sm:min-h-[620px]">
          <Image
            src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2000&q=80"
            alt={loc === "vi" ? "Vịnh Hạ Long, Việt Nam" : "Ha Long Bay, Vietnam"}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-900/70 via-brand-900/30 to-brand-900/70" />
          <div className="relative mx-auto flex min-h-[560px] w-full max-w-7xl flex-col justify-center px-4 py-12 sm:min-h-[620px] sm:py-0">
            <Badge tone="cta" className="mb-4 w-fit bg-white/95 text-cta-700 shadow">
              {t(loc, "hero_badge")}
            </Badge>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
              {t(loc, "hero_title")}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{t(loc, "hero_subtitle")}</p>
            <div className="mt-7 max-w-4xl">
              <SearchBar locale={loc} />
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-white/90">
              <span className="font-semibold text-white">{t(loc, "popular_searches")}</span>
              {popularSearches.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white backdrop-blur transition hover:bg-white/30"
                >
                  {s.label}
                </Link>
              ))}
            </p>
            <p className="mt-3 text-sm text-white/80">
              {t(loc, "hotline")}:{" "}
              <a href={HOTLINE_TEL} className="font-bold text-white underline">
                {HOTLINE_DISPLAY}
              </a>{" "}
              ·{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline">
                WhatsApp
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Category shortcuts — horizontal scroll on mobile */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="flex w-[132px] shrink-0 snap-start flex-col items-center rounded-2xl border border-gray-200 bg-white px-2 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md sm:w-auto"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <c.icon className="h-6 w-6" />
              </span>
              <span className="mt-2 text-sm font-bold leading-tight text-gray-900">{c.label}</span>
              <span className="mt-0.5 line-clamp-2 text-[11px] leading-tight text-gray-500">{c.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust strip — real: 24h hotline, WhatsApp, pay after trip, free cancellation */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                <item.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-snug text-gray-900">{item.title}</span>
                <span className="mt-0.5 block text-xs text-gray-500">{item.desc}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Destinations — horizontal-scroll image cards with real tour counts */}
      <section className="mx-auto max-w-7xl px-4 pt-10">
        <SectionTitle
          title={t(loc, "popular_destinations")}
          action={
            <Link href={`/${loc}/tours`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
              {t(loc, "view_all")} <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {DESTINATIONS.map((d) => {
            const count = PRODUCTS.filter((p) => p.destinationId === d.id).length;
            return (
              <Link
                key={d.id}
                href={`/${loc}/tours?destination=${d.id}`}
                className="group relative block w-56 shrink-0 snap-start overflow-hidden rounded-2xl shadow-sm sm:w-64"
              >
                <span className="relative block aspect-[3/4]">
                  <Image
                    src={d.image}
                    alt={loc === "vi" ? d.nameVi : d.nameEn}
                    fill
                    sizes="256px"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute bottom-0 left-0 p-4">
                  <span className="block text-lg font-bold leading-tight text-white">
                    {loc === "vi" ? d.nameVi : d.nameEn}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-white/85">
                    {count} {t(loc, "tours_count")}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured tours */}
      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle
            title={t(loc, "featured_tours")}
            action={
              <Link href={`/${loc}/tours`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
                {t(loc, "view_all")} <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} locale={loc} />
            ))}
          </div>
        </div>
      </section>

      {/* Private car */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <SectionTitle
          title={t(loc, "private_car_title")}
          subtitle={t(loc, "private_car_subtitle")}
          action={
            <Link href={`/${loc}/private-car`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
              {t(loc, "view_all")} <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {carRoutes.map((r) => (
            <Link
              key={r.id}
              href={`/${loc}/private-car`}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="relative block aspect-[16/9] overflow-hidden">
                <Image
                  src={r.image}
                  alt={`${loc === "vi" ? r.fromVi : r.fromEn} → ${loc === "vi" ? r.toVi : r.toEn}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="block p-4">
                <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-600" />
                  {loc === "vi" ? r.fromVi : r.fromEn} → {loc === "vi" ? r.toVi : r.toEn}
                </span>
                <span className="mt-1 block text-xs text-gray-500">
                  {loc === "vi" ? r.durationVi : r.durationEn}
                </span>
                <span className="mt-2 block text-lg font-extrabold text-cta-600">
                  {r.priceVnd === null ? (
                    t(loc, "quote_note")
                  ) : (
                    <>
                      {t(loc, "from")} <Price vnd={r.priceVnd} locale={loc} /> {t(loc, "per_leg")}
                    </>
                  )}
                  {r.priceKind === "from" ? <span className="text-xs font-medium text-amber-700"> *</span> : null}
                </span>
                {r.priceKind === "from" ? (
                  <span className="text-[11px] text-amber-700">*{t(loc, "from_price_note")}</span>
                ) : null}
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <h3 className="mb-3 text-base font-bold text-gray-900">
            {loc === "vi" ? "Loại xe" : "Vehicle types"}
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {VEHICLES.map((v) => (
              <div key={v.id} className="rounded-xl border border-gray-200 bg-white p-3 text-center text-sm shadow-sm">
                <p className="font-bold text-gray-900">{loc === "vi" ? v.nameVi : v.nameEn}</p>
                <p className="mt-1 text-xs text-gray-500">
                  {loc === "vi"
                    ? `${v.seats - 1} hành khách + tài xế · ${v.luggage} vali`
                    : `${v.seats - 1} passengers + driver · ${v.luggage} bags`}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {loc === "vi"
              ? "“Chỗ” tính tổng số ghế kể cả tài xế — sức chứa hành khách = số chỗ − 1."
              : "“Chỗ” counts total seats including the driver — passenger capacity = seats − 1."}
          </p>
        </div>
      </section>

      {/* Airport transfer band */}
      <section className="bg-brand-600 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {loc === "vi" ? "Đưa đón sân bay Tân Sơn Nhất" : "Tan Son Nhat Airport Transfer"}
            </h2>
            <p className="mt-2 max-w-xl leading-relaxed text-white/85">
              {loc === "vi"
                ? "Tài xế đón tại sảnh đến, bảng tên, theo dõi chuyến bay. Xe riêng 4–45 chỗ, đặt trước hoặc đặt gấp."
                : "Driver waiting at arrivals with a name board, flight tracking. Private cars from 4 to 45 seats, book ahead or last minute."}
            </p>
            <p className="mt-3 text-lg font-bold">
              {t(loc, "from")} {formatPrice(450000, "VND", loc)} {t(loc, "per_leg")}{" "}
              <span className="text-sm font-normal text-white/75">*{t(loc, "from_price_note")}</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={`/${loc}/airport-transfer`} className="rounded-full bg-cta-500 px-6 py-3 text-center text-sm font-bold text-white hover:bg-cta-600">
              {t(loc, "book_now")}
            </Link>
            <a href={HOTLINE_TEL} className="rounded-full bg-white px-6 py-3 text-center text-sm font-bold text-brand-700 hover:bg-brand-50">
              {t(loc, "call_now")} — {HOTLINE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <SectionTitle
          title={t(loc, "best_sellers")}
          action={
            <Link href={`/${loc}/tours?sort=popular`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
              {t(loc, "view_all")} <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} locale={loc} />
          ))}
        </div>
      </section>

      {/* Top attractions & activities */}
      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle
            title={t(loc, "top_attractions")}
            action={
              <Link href={`/${loc}/tours?category=activity`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
                {t(loc, "view_all")} <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((p) => (
              <ProductCard key={p.id} product={p} locale={loc} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotions (DEMO) — horizontal strip */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <SectionTitle
          title={t(loc, "promotions")}
          subtitle={`${t(loc, "demo_badge")} — ${loc === "vi" ? "chưa phải khuyến mãi thật" : "not live promotions yet"}`}
        />
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {PROMOTIONS.map((promo) => (
            <div key={promo.code} className="w-72 shrink-0 snap-start rounded-2xl border border-dashed border-cta-500 bg-white p-4 shadow-sm">
              <p className="flex items-center justify-between">
                <span className="text-lg font-extrabold text-cta-600">{promo.code}</span>
                <span className="rounded-full bg-cta-500 px-2.5 py-0.5 text-xs font-bold text-white">−{promo.discountPct}%</span>
              </p>
              <p className="mt-1 text-sm font-bold text-gray-900">
                {loc === "vi" ? promo.titleVi : promo.titleEn}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {loc === "vi" ? promo.termsVi : promo.termsEn}
              </p>
              <p className="mt-2 text-xs text-gray-400">
                {loc === "vi" ? "Hết hạn" : "Valid until"} {promo.validUntil} · {t(loc, "demo_badge")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews — honest empty state, no fake reviews */}
      <section className="mx-auto max-w-7xl px-4 pb-10">
        <SectionTitle title={t(loc, "reviews_title")} />
        <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <ShieldCheck className="mx-auto h-10 w-10 text-teal-600" />
          <p className="mx-auto mt-3 max-w-xl text-gray-600">{t(loc, "reviews_empty")}</p>
        </div>
      </section>

      {/* Inspiration — Mui Ne card uses Thuy's real photo */}
      <section className="mx-auto max-w-7xl px-4 pb-10">
        <SectionTitle title={t(loc, "inspiration")} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80", title: loc === "vi" ? "Vịnh Hạ Long trong 1 ngày" : "Ha Long Bay in one day", href: `/${loc}/tours` },
            { img: "/images/mui-ne-fishing-village.jpg", title: loc === "vi" ? "Mũi Né: đồi cát & làng chài" : "Mui Ne: dunes & fishing village", href: `/${loc}/tours/mui-ne-jeep-tour` },
            { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80", title: loc === "vi" ? "Đà Lạt mát lạnh cuối tuần" : "A cool weekend in Da Lat", href: `/${loc}/tours/da-lat-city-tour` },
          ].map((a) => (
            <Link key={a.title} href={a.href} className="group relative block overflow-hidden rounded-2xl">
              <span className="relative block aspect-[16/10]">
                <Image
                  src={a.img}
                  alt={a.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-0 left-0 p-4 text-lg font-bold text-white">{a.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Travel guides — latest 4, original TMP Travel writing */}
      <section className="mx-auto max-w-7xl px-4 pb-10">
        <SectionTitle
          title={t(loc, "guides_title")}
          subtitle={t(loc, "guides_subtitle")}
          action={
            <Link href={`/${loc}/guides`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
              {t(loc, "view_all")} <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.slice(0, 4).map((g) => (
            <GuideCard key={g.id} guide={g} locale={loc} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 pb-4">
        <NewsletterForm locale={loc} />
      </section>
    </div>
  );
}
