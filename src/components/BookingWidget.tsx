"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CalendarDays, Clock, Users } from "lucide-react";
import type { Locale } from "@/lib/constants";
import type { Product } from "@/lib/data/products";
import { t } from "@/lib/i18n";
import { Price } from "./CurrencyProvider";
import { analytics } from "@/lib/analytics";

const TIMES = ["08:00", "09:00", "13:00", "15:00"];

/** Booking widget: sticky on desktop, fixed CTA on mobile (handled by page). */
export default function BookingWidget({
  product,
  locale,
  isCar = false,
}: {
  product: Product;
  locale: Locale;
  isCar?: boolean;
}) {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIMES[0]);
  const [guests, setGuests] = useState(2);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  const total = useMemo(() => {
    if (product.priceVnd === null) return null;
    const unit =
      product.priceUnit === "group" || product.priceUnit === "leg"
        ? quantity
        : guests * quantity;
    return product.priceVnd * unit;
  }, [product, guests, quantity]);

  const go = () => {
    if (!date) {
      setError(locale === "vi" ? "Vui lòng chọn ngày." : "Please choose a date.");
      return;
    }
    const params = new URLSearchParams({
      date,
      time,
      guests: String(guests),
      quantity: String(quantity),
    });
    analytics.beginCheckout(product.slug, total ?? 0);
    router.push(`/${locale}/booking/${product.slug}?${params.toString()}`);
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-lg">
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-gray-500">{t(locale, "from")}</p>
        {product.priceKind === "from" ? (
          <p className="text-xs text-amber-700">*{t(locale, "from_price_note")}</p>
        ) : null}
      </div>
      {product.priceVnd === null ? (
        <p className="mt-1 text-xl font-extrabold text-cta-600">{t(locale, "quote_note")}</p>
      ) : (
        <p className="mt-1 text-2xl font-extrabold text-cta-600">
          <Price vnd={product.priceVnd} locale={locale} />
          <span className="text-sm font-medium text-gray-500">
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

      <div className="mt-4 space-y-3">
        <label className="block">
          <span className="mb-1 flex items-center gap-1 text-sm font-semibold text-gray-700">
            <CalendarDays className="h-4 w-4" /> {t(locale, "date")}
          </span>
          <span className="relative block">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
            {!date ? (
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-400">
                {locale === "vi" ? "Chọn ngày" : "Select a date"}
              </span>
            ) : null}
          </span>
        </label>
        <label className="block">
          <span className="mb-1 flex items-center gap-1 text-sm font-semibold text-gray-700">
            <Clock className="h-4 w-4" /> {t(locale, "time")}
          </span>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500"
          >
            {TIMES.map((tm) => (
              <option key={tm} value={tm}>{tm}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 flex items-center gap-1 text-sm font-semibold text-gray-700">
            <Users className="h-4 w-4" /> {t(locale, "guests")}
          </span>
          <input
            type="number"
            min={1}
            max={45}
            value={guests}
            onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500"
          />
        </label>
        {isCar || product.priceUnit === "group" || product.priceUnit === "leg" ? (
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-gray-700">
              {locale === "vi" ? "Số lượng (xe / nhóm)" : "Quantity (cars / groups)"}
            </span>
            <input
              type="number"
              min={1}
              max={10}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500"
            />
          </label>
        ) : null}
      </div>

      {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}

      <div className="mt-4 flex items-center justify-between border-t pt-4">
        <span className="text-sm font-semibold text-gray-700">{t(locale, "total")}</span>
        <span className="text-xl font-extrabold text-cta-600">
          {total === null ? (
            <span className="text-base">{t(locale, "quote_note")}</span>
          ) : (
            <Price vnd={total} locale={locale} />
          )}
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {locale === "vi"
          ? "Giá cuối cùng sẽ được xác nhận trước khi bạn hoàn tất đặt chỗ."
          : "Final price will be confirmed before you complete your booking."}
      </p>
      <button
        onClick={go}
        className="mt-4 w-full rounded-xl bg-cta-500 py-3 text-base font-bold text-white hover:bg-cta-600"
      >
        {t(locale, "book_now")}
      </button>
    </div>
  );
}
