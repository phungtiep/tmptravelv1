/** Brand & contact constants — single source of truth for TMP Travel. */
export const BRAND_NAME = "TMP Travel";
export const BRAND_TAGLINE_EN = "Explore Vietnam, Book Your Journey.";
export const BRAND_TAGLINE_VI = "Khám phá Việt Nam, đặt hành trình của bạn.";
export const HOTLINE_DISPLAY = "+84 844 232 144";
export const HOTLINE_TEL = "tel:+84844232144";
export const WHATSAPP_URL = "https://wa.me/84844232144";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Domain reserved for production. NOTE: tmptravel.vn is NOT yet pointed to
 *  Vercel (confirmed by Thuy 23/11/2026). Do not claim it is live. */
export const PRODUCTION_DOMAIN = "tmptravel.vn";

export const LOCALES = ["en", "vi"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Display-only reference rate for the VND/USD toggle. Shown in the UI as
 *  "tỷ giá tham khảo" — never used for charging. Real charges are in VND. */
export const USD_REFERENCE_RATE = 25000;

export const CURRENCIES = ["VND", "USD"] as const;
export type Currency = (typeof CURRENCIES)[number];
