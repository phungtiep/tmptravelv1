import Link from "next/link";
import { MessageCircle, Phone, Ticket } from "lucide-react";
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
  // Mobile-only bottom action bar: full-width, solid background, three equal
  // buttons. The old floating stack (phone + WhatsApp circles + "Book now"
  // pill, bottom-right) floated over page content and covered cards while
  // scrolling. Body already reserves 96px + safe-area at the bottom on
  // mobile (see globals.css), so this bar never hides page-end content.
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white shadow-[0_-4px_20px_rgba(10,61,145,0.12)] md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-3">
        <a
          href={HOTLINE_TEL}
          aria-label="Call hotline"
          className="flex flex-col items-center gap-0.5 py-2.5 text-brand-700 transition active:bg-brand-50"
        >
          <Phone className="h-5 w-5" />
          <span className="text-[11px] font-bold">{t(locale, "call_now")}</span>
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex flex-col items-center gap-0.5 border-x border-gray-100 py-2.5 text-[#1eb856] transition active:bg-green-50"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-[11px] font-bold">WhatsApp</span>
        </a>
        <Link
          href={`/${locale}/tours`}
          className="flex flex-col items-center gap-0.5 bg-cta-500 py-2.5 text-white transition active:bg-cta-600"
        >
          <Ticket className="h-5 w-5" />
          <span className="text-[11px] font-bold">{t(locale, "book_now")}</span>
        </Link>
      </div>
    </div>
  );
}
