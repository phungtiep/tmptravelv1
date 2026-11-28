import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { HOTLINE_DISPLAY, HOTLINE_TEL, SITE_URL, WHATSAPP_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "vi" ? "Liên hệ" : "Contact Us",
    description: "Contact TMP Travel — hotline +84 844 232 144, WhatsApp.",
    alternates: { canonical: `${SITE_URL}/${locale}/contact` },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
        {isVi ? "Liên hệ TMP Travel" : "Contact TMP Travel"}
      </h1>
      <p className="mt-2 text-gray-600">
        {isVi
          ? "Gọi hotline hoặc nhắn WhatsApp — chúng tôi trả lời nhanh, 7 ngày/tuần."
          : "Call the hotline or message WhatsApp — we reply fast, 7 days a week."}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a href={HOTLINE_TEL} className="flex items-start gap-3 rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md">
          <Phone className="h-6 w-6 text-brand-600" />
          <span>
            <span className="block font-bold text-gray-900">{isVi ? "Hotline" : "Hotline"}</span>
            <span className="block text-lg font-extrabold text-brand-700">{HOTLINE_DISPLAY}</span>
            <span className="block text-sm text-gray-500">{isVi ? "Gọi ngay" : "Call now"}</span>
          </span>
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md">
          <MessageCircle className="h-6 w-6 text-teal-600" />
          <span>
            <span className="block font-bold text-gray-900">WhatsApp</span>
            <span className="block text-lg font-extrabold text-teal-700">{HOTLINE_DISPLAY}</span>
            <span className="block text-sm text-gray-500">{isVi ? "Nhắn ngay" : "Chat now"}</span>
          </span>
        </a>
      </div>
      <div className="mt-6 rounded-2xl bg-gray-50 p-5">
        <p className="flex items-center gap-2 font-bold text-gray-900">
          <Mail className="h-5 w-5 text-brand-600" />
          {isVi ? "Gửi yêu cầu báo giá" : "Request a quote"}
        </p>
        <p className="mt-2 text-sm text-gray-600">
          {isVi
            ? "Cho chúng tôi biết ngày đi, số khách và tuyến xe/tour bạn cần — gửi qua WhatsApp hoặc gọi hotline để được báo giá nhanh nhất."
            : "Tell us your dates, guest count and the route or tour you need — send it on WhatsApp or call the hotline for the fastest quote."}
        </p>
        <Link href={`/${locale}/tours`} className="mt-3 inline-block rounded-full bg-cta-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-cta-600">
          {isVi ? "Xem tour & xe" : "Browse tours & cars"}
        </Link>
      </div>
      <p className="mt-6 text-xs text-gray-500">
        {isVi
          ? "Chưa công bố địa chỉ văn phòng, mã số thuế hay giấy phép kinh doanh — sẽ bổ sung khi có dữ liệu chính thức."
          : "No office address, tax code or business licence is published yet — these will be added once official data is available."}
      </p>
    </div>
  );
}
