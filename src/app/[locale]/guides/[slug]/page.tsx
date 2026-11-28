import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Check, Clock, Lightbulb, MapPin, Phone } from "lucide-react";
import GuideCard from "@/components/GuideCard";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui";
import { Price } from "@/components/CurrencyProvider";
import { CAR_ROUTES, PRODUCTS } from "@/lib/data/products";
import { GUIDES, GUIDE_CATEGORIES, findGuide, guideTitle } from "@/lib/data/guides";
import { HOTLINE_DISPLAY, HOTLINE_TEL, SITE_URL, WHATSAPP_URL, type Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";

export const instant = false;

export function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const g of GUIDES) {
    out.push({ locale: "en", slug: g.slug });
    out.push({ locale: "vi", slug: g.slug });
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return {};
  const isVi = locale === "vi";
  const title = isVi ? guide.titleVi : guide.titleEn;
  const desc = isVi ? guide.excerptVi : guide.excerptEn;
  return {
    title,
    description: desc,
    alternates: {
      canonical: `${SITE_URL}/${locale}/guides/${guide.slug}`,
      languages: {
        en: `${SITE_URL}/en/guides/${guide.slug}`,
        vi: `${SITE_URL}/vi/guides/${guide.slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: `${title} | TMP Travel`,
      description: desc,
      publishedTime: guide.publishedAt,
      authors: ["TMP Travel"],
      images: [{ url: guide.cover }],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const guide = findGuide(slug);
  if (!guide) notFound();
  const isVi = loc === "vi";
  const cat = GUIDE_CATEGORIES.find((c) => c.id === guide.category);
  const title = isVi ? guide.titleVi : guide.titleEn;
  const sections = guide.sections;
  const tips = isVi ? guide.tipsVi : guide.tipsEn;
  const relatedProducts = guide.relatedProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const route = guide.relatedRouteId
    ? CAR_ROUTES.find((r) => r.id === guide.relatedRouteId)
    : undefined;
  const otherGuides = GUIDES.filter((g) => g.id !== guide.id).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: isVi ? guide.excerptVi : guide.excerptEn,
    image: guide.cover,
    datePublished: guide.publishedAt,
    author: { "@type": "Organization", name: "TMP Travel" },
    publisher: {
      "@type": "Organization",
      name: "TMP Travel",
      telephone: "+84-844-232-144",
    },
    mainEntityOfPage: `${SITE_URL}/${loc}/guides/${guide.slug}`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd(SITE_URL, [
          { name: "TMP Travel", path: `/${loc}` },
          { name: t(loc, "nav_guides"), path: `/${loc}/guides` },
          { name: title, path: `/${loc}/guides/${guide.slug}` },
        ])}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
        <Link href={`/${loc}`} className="hover:text-brand-600">TMP Travel</Link>
        {" / "}
        <Link href={`/${loc}/guides`} className="hover:text-brand-600">{t(loc, "nav_guides")}</Link>
        {" / "}
        <span className="font-semibold text-gray-800">{isVi ? guide.destinationVi : guide.destinationEn}</span>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_340px]">
        <article>
          {/* Cover hero */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={guide.cover}
              alt={isVi ? guide.coverAltVi : guide.coverAltEn}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge tone="brand">{isVi ? cat?.vi : cat?.en}</Badge>
            <span className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="h-4 w-4 text-brand-600" />
              {isVi ? guide.destinationVi : guide.destinationEn}
            </span>
            <span className="flex items-center gap-1 text-sm text-gray-500">
              <Clock className="h-4 w-4 text-brand-600" />
              {guide.readingMinutes} {t(loc, "guides_min_read")}
            </span>
            <span className="flex items-center gap-1 text-sm text-gray-500">
              <BookOpen className="h-4 w-4 text-brand-600" />
              {t(loc, "guides_by")}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            {isVi ? guide.excerptVi : guide.excerptEn}
          </p>
          <p className="mt-2 text-sm text-gray-400">
            {isVi ? "Đăng ngày" : "Published"} {guide.publishedAt}
          </p>

          {/* Table of contents */}
          <nav aria-label={t(loc, "guides_contents")} className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h2 className="text-base font-bold text-gray-900">{t(loc, "guides_contents")}</h2>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm">
              {sections.map((s, i) => (
                <li key={s.headingEn}>
                  <a href={`#section-${i + 1}`} className="font-medium text-brand-700 hover:underline">
                    {isVi ? s.headingVi : s.headingEn}
                  </a>
                </li>
              ))}
              <li>
                <a href="#tips" className="font-medium text-brand-700 hover:underline">{t(loc, "guides_tips")}</a>
              </li>
              <li>
                <a href="#faq" className="font-medium text-brand-700 hover:underline">{t(loc, "guides_faq")}</a>
              </li>
            </ol>
          </nav>

          {/* Sections */}
          {sections.map((s, i) => (
            <section key={s.headingEn} id={`section-${i + 1}`} className="mt-8 scroll-mt-32">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                {isVi ? s.headingVi : s.headingEn}
              </h2>
              {(isVi ? s.paragraphsVi : s.paragraphsEn).map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-gray-700">
                  {p}
                </p>
              ))}
            </section>
          ))}

          {/* Tips box */}
          <section id="tips" className="mt-8 scroll-mt-32 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
              <Lightbulb className="h-5 w-5 text-amber-600" /> {t(loc, "guides_tips")}
            </h2>
            <ul className="mt-3 space-y-2">
              {tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" /> {tip}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section id="faq" className="mt-8 scroll-mt-32 space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">{t(loc, "guides_faq")}</h2>
            {guide.faq.map((f) => (
              <details key={f.qEn} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer text-base font-bold text-gray-900">
                  {isVi ? f.qVi : f.qEn}
                </summary>
                <p className="mt-2 leading-relaxed text-gray-700">{isVi ? f.aVi : f.aEn}</p>
              </details>
            ))}
          </section>

          {/* Related products */}
          {relatedProducts.length > 0 ? (
            <section className="mt-10">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">{t(loc, "guides_related")}</h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} locale={loc} />
                ))}
              </div>
            </section>
          ) : null}
        </article>

        {/* Sidebar: CTA */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-lg font-extrabold text-gray-900">{t(loc, "guides_cta_title")}</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{t(loc, "guides_cta_text")}</p>
            {route ? (
              <div className="mt-4 rounded-xl bg-brand-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
                  {t(loc, "guides_car_route")}
                </p>
                <p className="mt-1 text-sm font-bold text-gray-900">
                  {isVi ? route.fromVi : route.fromEn} → {isVi ? route.toVi : route.toEn}
                </p>
                <p className="mt-1 text-lg font-extrabold text-cta-600">
                  {route.priceVnd === null ? (
                    t(loc, "quote_note")
                  ) : (
                    <>
                      {t(loc, "from")} <Price vnd={route.priceVnd} locale={loc} /> {t(loc, "per_leg")}
                    </>
                  )}
                  {route.priceKind === "from" ? <span className="text-xs font-medium text-amber-700"> *</span> : null}
                </p>
                {route.priceKind === "from" ? (
                  <p className="text-[11px] text-amber-700">*{t(loc, "from_price_note")}</p>
                ) : null}
                <Link
                  href={`/${loc}/private-car`}
                  className="mt-3 block rounded-full bg-brand-600 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-brand-700"
                >
                  {t(loc, "book_now")}
                </Link>
              </div>
            ) : null}
            <a
              href={HOTLINE_TEL}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-cta-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-cta-600"
            >
              <Phone className="h-4 w-4" /> {HOTLINE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-teal-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
            >
              WhatsApp
            </a>
          </div>

          {/* More guides */}
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="font-bold text-gray-900">{t(loc, "nav_guides")}</p>
            <ul className="mt-3 space-y-3">
              {otherGuides.map((g) => (
                <li key={g.id}>
                  <Link
                    href={`/${loc}/guides/${g.slug}`}
                    className="group flex gap-3"
                  >
                    <span className="relative block h-16 w-24 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={g.cover}
                        alt={isVi ? g.coverAltVi : g.coverAltEn}
                        fill
                        sizes="96px"
                        className="object-cover transition group-hover:scale-105"
                      />
                    </span>
                    <span className="line-clamp-3 text-sm font-semibold leading-snug text-gray-800 group-hover:text-brand-600">
                      {isVi ? g.titleVi : g.titleEn}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/${loc}/guides`}
              className="mt-4 block text-sm font-bold text-brand-600 hover:underline"
            >
              {t(loc, "view_all")} →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
