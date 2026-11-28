import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Clock, Plane } from "lucide-react";
import { CAR_ROUTES } from "@/lib/data/products";
import { HOTLINE_DISPLAY, HOTLINE_TEL, SITE_URL, WHATSAPP_URL, type Locale } from "@/lib/constants";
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
    title: locale === "vi" ? "Xe đưa đón sân bay Tân Sơn Nhất" : "Tan Son Nhat Airport Transfer",
    description:
      locale === "vi"
        ? "Đưa đón sân bay Tân Sơn Nhất đúng giờ, xe riêng 4–45 chỗ, tài xế đón tại sảnh đến. Đặt online — TMP Travel."
        : "On-time Tan Son Nhat airport transfer, private cars 4–45 seats, driver at arrivals. Book online — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/airport-transfer` },
  };
}

export default async function AirportTransferPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const tsn = CAR_ROUTES.find((r) => r.id === "tsn-airport");
  const benefits = loc === "vi"
    ? ["Tài xế đón tại sảnh đến, cầm bảng tên", "Theo dõi chuyến bay — chờ miễn phí nếu bay trễ", "Xe riêng 4–45 chỗ, điều hòa, wifi theo yêu cầu", "Giá cố định theo tuyến, không phụ phí ẩn"]
    : ["Driver at arrivals with a name board", "Flight tracking — free waiting if your flight is late", "Private cars 4–45 seats, A/C, wifi on request", "Fixed route pricing, no hidden fees"];
  const faqs = loc === "vi"
    ? [
        { q: "Tài xế đón tôi ở đâu?", a: "Tại sảnh đến, cầm bảng tên TMP Travel với tên của bạn. Tài xế nhắn WhatsApp khi bạn hạ cánh." },
        { q: "Chuyến bay trễ thì sao?", a: "Chúng tôi theo dõi chuyến bay và chờ miễn phí trong trường hợp trễ." },
        { q: "Có xe cho đoàn lớn không?", a: "Có — Solati 16 chỗ, xe 29 và 45 chỗ. Liên hệ hotline để báo giá đoàn." },
      ]
    : [
        { q: "Where does the driver meet me?", a: "At arrivals, holding a TMP Travel name board with your name. The driver messages you on WhatsApp when you land." },
        { q: "What if my flight is delayed?", a: "We track your flight and wait for free in case of delays." },
        { q: "Do you have cars for large groups?", a: "Yes — Solati 16 seats, 29- and 45-seat buses. Call the hotline for a group quote." },
      ];

  return (
    <div>
      <section className="relative">
        <div className="relative h-[360px] w-full">
          <Image
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80"
            alt={loc === "vi" ? "Sân bay Tân Sơn Nhất" : "Tan Son Nhat Airport"}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-900/60" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold text-white/85">
              <Plane className="h-4 w-4" /> {loc === "vi" ? "Đưa đón sân bay" : "Airport Transfer"}
            </p>
            <h1 className="mt-2 max-w-2xl text-4xl font-extrabold leading-tight">
              {loc === "vi" ? "Xe đưa đón sân bay Tân Sơn Nhất" : "Tan Son Nhat Airport Transfer"}
            </h1>
            <p className="mt-2 max-w-xl text-white/90">
              {loc === "vi"
                ? "Đón đúng giờ, giá cố định, xe riêng có tài xế."
                : "On-time pickup, fixed pricing, private car with driver."}
            </p>
            {tsn ? (
              <p className="mt-3 text-xl font-bold">
                {t(loc, "from")} <Price vnd={tsn.priceVnd} locale={loc} /> {t(loc, "per_leg")}{" "}
                <span className="text-sm font-normal text-white/80">*{t(loc, "from_price_note")}</span>
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={`/${loc}/tours?q=airport`} className="rounded-full bg-cta-500 px-6 py-3 text-sm font-bold text-white hover:bg-cta-600">
                {t(loc, "book_now")}
              </Link>
              <a href={HOTLINE_TEL} className="rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700">
                {t(loc, "call_now")} — {HOTLINE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-teal-600 px-6 py-3 text-sm font-bold text-white">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900">{loc === "vi" ? "Vì sao chọn TMP Travel?" : "Why choose TMP Travel?"}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 rounded-2xl border bg-white p-4 text-gray-700 shadow-sm">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" /> {b}
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-2xl font-bold text-gray-900">{loc === "vi" ? "Tuyến sân bay" : "Airport routes"}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {CAR_ROUTES.filter((r) => r.id === "tsn-airport" || r.id.startsWith("hcmc-")).slice(0, 4).map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-2xl border bg-white p-4 shadow-sm">
              <div>
                <p className="font-bold text-gray-900">
                  {loc === "vi" ? r.fromVi : r.fromEn} → {loc === "vi" ? r.toVi : r.toEn}
                </p>
                <p className="flex items-center gap-1 text-sm text-gray-500">
                  <Clock className="h-4 w-4" /> {loc === "vi" ? r.durationVi : r.durationEn}
                </p>
              </div>
              <p className="text-right font-extrabold text-brand-700">
                {t(loc, "from")} <Price vnd={r.priceVnd} locale={loc} />
                {r.priceKind === "from" ? <span className="text-xs text-amber-700"> *</span> : null}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-bold text-gray-900">{loc === "vi" ? "Câu hỏi thường gặp" : "FAQ"}</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border bg-white p-4 shadow-sm">
              <summary className="cursor-pointer font-bold text-gray-900">{f.q}</summary>
              <p className="mt-2 text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-xs text-gray-500">{t(loc, "demo_note")}</p>
      </section>
    </div>
  );
}
