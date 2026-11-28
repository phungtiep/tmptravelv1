import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, MapPin, Phone, Star, X } from "lucide-react";
import BookingWidget from "@/components/BookingWidget";
import Gallery from "@/components/Gallery";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui";
import { PRODUCTS, findDestination, findProduct } from "@/lib/data/products";
import { HOTLINE_DISPLAY, HOTLINE_TEL, SITE_URL, WHATSAPP_URL, type Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";

export const instant = false;

export function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const p of PRODUCTS) {
    out.push({ locale: "en", slug: p.slug });
    out.push({ locale: "vi", slug: p.slugVi });
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = findProduct(slug);
  if (!product) return {};
  const isVi = locale === "vi";
  const name = isVi ? product.nameVi : product.nameEn;
  const desc = isVi ? product.shortVi : product.shortEn;
  return {
    title: name,
    description: desc,
    alternates: {
      canonical: `${SITE_URL}/${locale}/tours/${isVi ? product.slugVi : product.slug}`,
      languages: {
        en: `${SITE_URL}/en/tours/${product.slug}`,
        vi: `${SITE_URL}/vi/tours/${product.slugVi}`,
      },
    },
    openGraph: {
      type: "website",
      title: `${name} | TMP Travel`,
      description: desc,
      images: product.images[0] ? [{ url: product.images[0].src }] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const product = findProduct(slug);
  if (!product) notFound();
  const dest = findDestination(product.destinationId);
  const name = loc === "vi" ? product.nameVi : product.nameEn;
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.destinationId === product.destinationId,
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description: loc === "vi" ? product.descriptionVi : product.descriptionEn,
    image: product.images.map((i) => i.src),
    provider: { "@type": "TravelAgency", name: "TMP Travel", telephone: "+84-844-232-144" },
    ...(product.priceVnd !== null
      ? {
          offers: {
            "@type": "Offer",
            price: product.priceVnd,
            priceCurrency: "VND",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/${loc}/tours/${loc === "vi" ? product.slugVi : product.slug}`,
          },
        }
      : {}),
    // No AggregateRating / Review — demo catalogue has no real reviews.
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 lg:pb-8">
      <JsonLd data={jsonLd} />
      <JsonLd
        data={breadcrumbJsonLd(SITE_URL, [
          { name: "TMP Travel", path: `/${loc}` },
          { name: t(loc, "nav_tours"), path: `/${loc}/tours` },
          { name, path: `/${loc}/tours/${loc === "vi" ? product.slugVi : product.slug}` },
        ])}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
        <Link href={`/${loc}`} className="hover:text-brand-600">TMP Travel</Link>
        {" / "}
        <Link href={`/${loc}/tours`} className="hover:text-brand-600">{t(loc, "nav_tours")}</Link>
        {" / "}
        <span className="font-semibold text-gray-800">{name}</span>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <Gallery images={product.images} name={name} locale={loc} />

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-gray-900">{name}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-brand-600" />
              {loc === "vi" ? dest?.nameVi : dest?.nameEn}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-brand-600" />
              {loc === "vi" ? product.durationVi : product.durationEn}
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 text-gray-400" /> {t(loc, "no_rating")}
            </span>
            <Badge tone="grey">{t(loc, "demo_badge")}</Badge>
          </p>

          <p className="mt-4 text-gray-700 leading-relaxed">
            {loc === "vi" ? product.descriptionVi : product.descriptionEn}
          </p>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-900">{loc === "vi" ? "Điểm nổi bật" : "Highlights"}</h2>
            <ul className="mt-3 space-y-2">
              {(loc === "vi" ? product.highlightsVi : product.highlightsEn).map((h) => (
                <li key={h} className="flex items-start gap-2 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" /> {h}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-900">{loc === "vi" ? "Lịch trình" : "Itinerary"}</h2>
            <ol className="mt-3 space-y-5 border-l-2 border-brand-100 pl-5">
              {(product.itinerary).map((s) => (
                <li key={s.titleEn} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-brand-600 bg-white" />
                  <p className="font-bold text-gray-900">{loc === "vi" ? s.titleVi : s.titleEn}</p>
                  <p className="text-gray-600">{loc === "vi" ? s.textVi : s.textEn}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{loc === "vi" ? "Bao gồm" : "What's included"}</h2>
              <ul className="mt-3 space-y-2">
                {(loc === "vi" ? product.includedVi : product.includedEn).map((x) => (
                  <li key={x} className="flex items-start gap-2 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{loc === "vi" ? "Không bao gồm" : "What's excluded"}</h2>
              <ul className="mt-3 space-y-2">
                {(loc === "vi" ? product.excludedVi : product.excludedEn).map((x) => (
                  <li key={x} className="flex items-start gap-2 text-gray-700">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-8 space-y-3">
            <details className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm" open>
              <summary className="cursor-pointer text-lg font-bold text-gray-900">{loc === "vi" ? "Chính sách hủy" : "Cancellation policy"}</summary>
              <p className="mt-2 text-gray-700">{loc === "vi" ? product.cancellationVi : product.cancellationEn}</p>
            </details>
            <details className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer text-lg font-bold text-gray-900">{loc === "vi" ? "Thanh toán & đặt chỗ" : "Payment & booking"}</summary>
              <p className="mt-2 text-gray-700">
                {loc === "vi"
                  ? "Thanh toán sau chuyến đi bằng tiền mặt hoặc chuyển khoản — không cần đặt cọc. Giá cuối cùng được xác thực lại từ hệ thống khi đặt."
                  : "Pay after your trip by cash or bank transfer — no deposit needed. The final price is re-validated server-side at booking."}
              </p>
              <p className="mt-2 text-sm">
                <Link href={`/${loc}/booking-policy`} className="font-bold text-brand-600 hover:underline">
                  {loc === "vi" ? "Xem chính sách đặt chỗ" : "Read the booking policy"}
                </Link>
                {" · "}
                <Link href={`/${loc}/payment-policy`} className="font-bold text-brand-600 hover:underline">
                  {loc === "vi" ? "Chính sách thanh toán" : "Payment policy"}
                </Link>
              </p>
            </details>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-900">{loc === "vi" ? "Đánh giá khách hàng" : "Customer reviews"}</h2>
            <p className="mt-2 rounded-2xl border bg-white p-5 text-gray-600">{t(loc, "reviews_empty")}</p>
          </section>

          {related.length > 0 ? (
            <section className="mt-10">
              <h2 className="text-xl font-bold text-gray-900">{loc === "vi" ? "Có thể bạn thích" : "You may also like"}</h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} locale={loc} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <BookingWidget product={product} locale={loc} isCar={product.category === "car" || product.category === "transfer"} />
          <div className="mt-4 rounded-2xl border bg-white p-5 shadow-sm">
            <p className="font-bold text-gray-900">{loc === "vi" ? "Cần hỗ trợ?" : "Need help?"}</p>
            <p className="mt-2 text-sm text-gray-600">
              {loc === "vi" ? "Gọi hotline hoặc nhắn WhatsApp — chúng tôi trả lời nhanh." : "Call the hotline or message WhatsApp — we reply fast."}
            </p>
            <a href={HOTLINE_TEL} className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-700">
              <Phone className="h-4 w-4" /> {HOTLINE_DISPLAY}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-teal-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-700">
              WhatsApp
            </a>
          </div>
        </aside>
      </div>

      {/* Mobile fixed CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white p-3 lg:hidden">
        <Link
          href={`/${loc}/booking/${product.slug}`}
          className="block rounded-full bg-cta-500 py-3 text-center text-base font-bold text-white"
        >
          {t(loc, "book_now")}
        </Link>
      </div>
    </div>
  );
}
