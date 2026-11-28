import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND_NAME, HOTLINE_DISPLAY, HOTLINE_TEL, WHATSAPP_URL, type Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const col = (title: string, links: { label: string; href: string }[]) => (
    <div>
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-900">{title}</h3>
      <ul className="space-y-2 text-sm text-gray-600">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="hover:text-brand-600">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="mt-12 border-t bg-gray-50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-lg font-black text-white">T</span>
            <span className="text-lg font-extrabold text-brand-700">{BRAND_NAME}</span>
          </div>
          <p className="mt-3 text-sm text-gray-600">{t(locale, "footer_about")}</p>
          <p className="mt-4 text-sm">
            <span className="font-semibold">{t(locale, "hotline")}: </span>
            <a href={HOTLINE_TEL} className="font-bold text-brand-700 hover:underline">{HOTLINE_DISPLAY}</a>
          </p>
          <p className="mt-1 text-sm">
            <span className="font-semibold">WhatsApp: </span>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-teal-700 hover:underline">{HOTLINE_DISPLAY}</a>
          </p>
          <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            {t(locale, "demo_badge")} — {locale === "vi" ? "danh mục demo" : "demo catalogue"}
          </p>
        </div>
        {col(t(locale, "footer_services"), [
          { label: t(locale, "nav_tours"), href: `/${locale}/tours` },
          { label: t(locale, "nav_private_car"), href: `/${locale}/private-car` },
          { label: t(locale, "nav_airport"), href: `/${locale}/airport-transfer` },
          { label: t(locale, "nav_attractions"), href: `/${locale}/tours?category=attraction` },
          { label: t(locale, "nav_guides"), href: `/${locale}/guides` },
        ])}
        {col(t(locale, "footer_company"), [
          { label: locale === "vi" ? "Về chúng tôi" : "About Us", href: `/${locale}/about` },
          { label: t(locale, "contact_us"), href: `/${locale}/contact` },
          { label: locale === "vi" ? "Chính sách bảo mật" : "Privacy Policy", href: `/${locale}/privacy` },
          { label: locale === "vi" ? "Điều khoản" : "Terms & Conditions", href: `/${locale}/terms` },
        ])}
        {col(t(locale, "footer_support"), [
          { label: locale === "vi" ? "Chính sách hủy & hoàn tiền" : "Cancellation & Refund Policy", href: `/${locale}/cancellation` },
          { label: locale === "vi" ? "Chính sách đặt chỗ" : "Booking Policy", href: `/${locale}/booking-policy` },
          { label: locale === "vi" ? "Chính sách thanh toán" : "Payment Policy", href: `/${locale}/payment-policy` },
          { label: t(locale, "nav_my_bookings"), href: `/${locale}/account/bookings` },
        ])}
      </div>
      <div className="border-t px-4 py-4 text-center text-xs text-gray-500">
        <p>{t(locale, "payment_methods")}</p>
        <p className="mt-1">© 2026 {BRAND_NAME}. {t(locale, "footer_rights")} {t(locale, "hotline")}: {HOTLINE_DISPLAY}</p>
      </div>
    </footer>
  );
}

export function FloatingContact({ locale }: { locale: Locale }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 md:hidden">
      <a
        href={HOTLINE_TEL}
        aria-label="Call hotline"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <Link
        href={`/${locale}/tours`}
        className="flex h-12 items-center justify-center rounded-full bg-cta-500 px-4 text-sm font-bold text-white shadow-lg"
      >
        {t(locale, "book_now")}
      </Link>
    </div>
  );
}
