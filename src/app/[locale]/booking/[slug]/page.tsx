import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";
import { findProduct } from "@/lib/data/products";
import type { Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";

/** Booking pages are private — never indexed (robots + noindex here). */
export const instant = false;

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function BookingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale, slug } = await params;
  const sp = await searchParams;
  const loc = locale as Locale;
  const product = findProduct(slug);
  if (!product) notFound();

  const initial = {
    date: typeof sp.date === "string" ? sp.date : "",
    time: typeof sp.time === "string" ? sp.time : "09:00",
    guests: typeof sp.guests === "string" ? Number(sp.guests) || 2 : 2,
    quantity: typeof sp.quantity === "string" ? Number(sp.quantity) || 1 : 1,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
        <Link href={`/${loc}`} className="hover:text-brand-600">TMP Travel</Link>
        {" / "}
        <Link href={`/${loc}/tours/${loc === "vi" ? product.slugVi : product.slug}`} className="hover:text-brand-600">
          {loc === "vi" ? product.nameVi : product.nameEn}
        </Link>
        {" / "}
        <span className="font-semibold text-gray-800">
          {loc === "vi" ? "Đặt chỗ" : "Checkout"}
        </span>
      </nav>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">
        {loc === "vi" ? "Đặt chỗ" : "Checkout"} — {loc === "vi" ? product.nameVi : product.nameEn}
      </h1>
      <p className="mt-2 text-gray-600">
        {t(loc, "date")}: {initial.date || "—"} · {t(loc, "time")}: {initial.time} ·{" "}
        {t(loc, "guests")}: {initial.guests}
        {initial.quantity > 1 ? ` · ×${initial.quantity}` : ""}
      </p>
      <div className="mt-6">
        <CheckoutForm product={product} locale={loc} initial={initial} />
      </div>
    </div>
  );
}
