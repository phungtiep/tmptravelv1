import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";
import type { Locale } from "@/lib/constants";
import { PROMOTIONS, findDestination, type Product } from "@/lib/data/products";
import { t } from "@/lib/i18n";
import { Price } from "./CurrencyProvider";
import { Badge } from "./ui";

export function productName(p: Product, locale: Locale): string {
  return locale === "vi" ? p.nameVi : p.nameEn;
}

export function productUrl(p: Product, locale: Locale): string {
  return `/${locale}/tours/${locale === "vi" ? p.slugVi : p.slug}`;
}

/** DEMO promo attached to a product, if one exists in the data. Never invented. */
function promoFor(productId: string) {
  if (productId === "mui-ne-jeep-tour") {
    return PROMOTIONS.find((pr) => pr.code === "JEEP5");
  }
  return undefined;
}

const CATEGORY_LABEL: Record<string, { en: string; vi: string }> = {
  tour: { en: "Tour", vi: "Tour" },
  activity: { en: "Activity", vi: "Hoạt động" },
  attraction: { en: "Ticket", vi: "Vé tham quan" },
  car: { en: "Private car", vi: "Xe riêng" },
  transfer: { en: "Transfer", vi: "Đưa đón" },
};

/**
 * Klook-style product card: 4:3 photo, badge top-left only when the data
 * supports it, 2-line clamped title, destination + duration, orange price.
 * No fake ratings — products without real reviews show "No reviews yet".
 */
export default function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const dest = findDestination(product.destinationId);
  const img = product.images[0];
  const url = productUrl(product, locale);
  const promo = promoFor(product.id);
  const cat = CATEGORY_LABEL[product.category] ?? CATEGORY_LABEL.tour;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl">
      <Link href={url} className="relative block aspect-[4/3] overflow-hidden bg-gray-100" aria-label={productName(product, locale)}>
        <Image
          src={img.src}
          alt={locale === "vi" ? img.altVi : img.altEn}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge tone="brand" className="bg-white/95 shadow-sm">
            {locale === "vi" ? cat.vi : cat.en}
          </Badge>
          {product.bestSeller ? (
            <Badge tone="cta" className="shadow-sm">
              {locale === "vi" ? "Bán chạy" : "Best seller"}
            </Badge>
          ) : null}
          {promo ? (
            <Badge tone="cta" className="bg-cta-500 text-white shadow-sm">
              −{promo.discountPct}% · {t(locale, "demo_badge")}
            </Badge>
          ) : null}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center gap-1 text-xs font-medium text-gray-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600" />
          <span className="truncate">{locale === "vi" ? dest?.nameVi : dest?.nameEn}</span>
          <span className="ml-auto flex shrink-0 items-center gap-1 text-gray-400">
            <Clock className="h-3.5 w-3.5" />
            {locale === "vi" ? product.durationVi : product.durationEn}
          </span>
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-[2.6em] text-[15px] font-bold leading-snug text-gray-900">
          <Link href={url} className="hover:text-brand-600">
            {productName(product, locale)}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-gray-600">
          {locale === "vi" ? product.shortVi : product.shortEn}
        </p>
        <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
          <Users className="h-3.5 w-3.5" />
          {t(locale, "no_rating")}
        </p>
        <div className="mt-auto flex items-end justify-between border-t border-gray-100 pt-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
              {t(locale, "from")}
              {product.priceKind === "from" ? <span className="normal-case text-amber-700"> *</span> : null}
            </p>
            {product.priceVnd === null ? (
              <p className="text-base font-extrabold leading-tight text-brand-700">{t(locale, "quote_note")}</p>
            ) : (
              <p className="text-xl font-extrabold leading-tight text-cta-600">
                <Price vnd={product.priceVnd} locale={locale} />
                <span className="text-xs font-medium text-gray-500">
                  {" "}
                  {product.priceUnit === "group"
                    ? t(locale, "per_group")
                    : product.priceUnit === "person"
                      ? t(locale, "per_person")
                      : product.priceUnit === "leg"
                        ? t(locale, "per_leg")
                        : t(locale, "per_day")}
                </span>
              </p>
            )}
            {product.priceKind === "from" ? (
              <p className="text-[11px] leading-tight text-amber-700">*{t(locale, "from_price_note")}</p>
            ) : null}
          </div>
          <span className="rounded-full bg-brand-600 px-3.5 py-2 text-xs font-bold text-white transition group-hover:bg-brand-700">
            {t(locale, "book_now")}
          </span>
        </div>
      </div>
    </article>
  );
}
