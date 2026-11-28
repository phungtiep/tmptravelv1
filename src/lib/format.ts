import {
  USD_REFERENCE_RATE,
  type Currency,
  type Locale,
} from "./constants";

/** Format a VND amount in the selected display currency.
 *  USD is an approximate display conversion at the reference rate. */
export function formatPrice(
  vnd: number | null | undefined,
  currency: Currency,
  locale: Locale,
): string {
  if (vnd === null || vnd === undefined) return locale === "vi" ? "Liên hệ báo giá" : "Contact for quote";
  if (currency === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(vnd / USD_REFERENCE_RATE);
  }
  return new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(vnd);
}

export function formatDate(dateStr: string, locale: Locale): string {
  const d = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

/** "chỗ" counts TOTAL seats including the driver, so passenger capacity = seats − 1. */
export function passengerCapacity(totalSeats: number): number {
  return Math.max(0, totalSeats - 1);
}
