import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Car, Clock, MapPin, Users } from "lucide-react";
import { CAR_ROUTES, VEHICLES } from "@/lib/data/products";
import { SITE_URL, type Locale } from "@/lib/constants";
import { Price } from "@/components/CurrencyProvider";
import { t } from "@/lib/i18n";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "vi" ? "Thuê xe riêng có tài xế" : "Private Car Rental with Driver",
    description:
      locale === "vi"
        ? "Thuê xe riêng 4–45 chỗ có tài xế: Sài Gòn – Mũi Né, Phan Thiết, Đà Lạt, Nha Trang. Một chiều, khứ hồi, theo giờ, theo ngày."
        : "Private cars 4–45 seats with driver: Ho Chi Minh City to Mui Ne, Phan Thiet, Da Lat, Nha Trang. One-way, round-trip, hourly, daily.",
    alternates: { canonical: `${SITE_URL}/${locale}/private-car` },
  };
}

export default async function PrivateCarPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
        <Link href={`/${loc}`} className="hover:text-brand-600">TMP Travel</Link>
        {" / "}
        <span className="font-semibold text-gray-800">{t(loc, "nav_private_car")}</span>
      </nav>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">
        {loc === "vi" ? "Thuê xe riêng có tài xế" : "Private car rental with driver"}
      </h1>
      <p className="mt-2 max-w-3xl text-gray-600">
        {loc === "vi"
          ? "Một chiều, khứ hồi, thuê theo giờ hoặc theo ngày. Giá được xác thực lại khi đặt — giá “từ” là giá tham khảo, sẽ xác nhận trước khi đặt."
          : "One-way, round-trip, hourly or daily rental. Prices are re-validated at booking — “from” prices are reference prices, confirmed before booking."}
      </p>

      <h2 className="mt-10 text-2xl font-bold text-gray-900">{loc === "vi" ? "Tuyến xe phổ biến" : "Popular routes"}</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CAR_ROUTES.map((r) => (
          <article key={r.id} className="overflow-hidden rounded-2xl border bg-white shadow-sm">
            <span className="relative block aspect-[16/9]">
              <Image src={r.image} alt={`${loc === "vi" ? r.fromVi : r.fromEn} → ${loc === "vi" ? r.toVi : r.toEn}`} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
            </span>
            <div className="p-4">
              <p className="flex items-center gap-1 font-bold text-gray-900">
                <MapPin className="h-4 w-4 text-brand-600" />
                {loc === "vi" ? r.fromVi : r.fromEn} → {loc === "vi" ? r.toVi : r.toEn}
              </p>
              <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                <Clock className="h-4 w-4" /> {loc === "vi" ? r.durationVi : r.durationEn}
              </p>
              <p className="mt-2 text-lg font-extrabold text-brand-700">
                {r.priceVnd === null ? t(loc, "quote_note") : (
                  <>{t(loc, "from")} <Price vnd={r.priceVnd} locale={loc} /> {t(loc, "per_leg")}</>
                )}
                {r.priceKind === "from" ? <span className="text-xs text-amber-700"> *</span> : null}
              </p>
              {r.priceKind === "from" ? <p className="text-[11px] text-amber-700">*{t(loc, "from_price_note")}</p> : null}
              <Link href={`/${loc}/tours?q=${encodeURIComponent(loc === "vi" ? r.toVi : r.toEn)}`} className="mt-3 inline-block rounded-full bg-cta-500 px-4 py-2 text-sm font-bold text-white hover:bg-cta-600">
                {t(loc, "book_now")}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold text-gray-900">{loc === "vi" ? "Loại xe" : "Vehicle types"}</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {VEHICLES.map((v) => (
          <article key={v.id} className="overflow-hidden rounded-2xl border bg-white shadow-sm">
            <span className="relative block aspect-[16/9]">
              <Image src={v.image} alt={loc === "vi" ? v.nameVi : v.nameEn} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
            </span>
            <div className="p-4">
              <p className="flex items-center gap-2 font-bold text-gray-900">
                <Car className="h-5 w-5 text-brand-600" /> {loc === "vi" ? v.nameVi : v.nameEn}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                {loc === "vi"
                  ? `${v.seats} chỗ (gồm tài xế) — ${v.seats - 1} hành khách · ${v.luggage} vali`
                  : `${v.seats} seats incl. driver — ${v.seats - 1} passengers · ${v.luggage} bags`}
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
                {(loc === "vi" ? v.featuresVi : v.featuresEn).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-500">{t(loc, "demo_note")}</p>
    </div>
  );
}
