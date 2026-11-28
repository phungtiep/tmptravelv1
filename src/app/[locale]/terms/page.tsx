import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isVi = locale === "vi";
  return {
    title: isVi ? "Điều khoản & điều kiện" : "Terms & Conditions",
    description: isVi ? "Điều khoản & điều kiện — TMP Travel." : "Terms & Conditions — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/terms` },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{isVi ? "Điều khoản & điều kiện" : "Terms & Conditions"}</h1>
      <div className="prose mt-6 space-y-4 text-gray-700">
        {isVi ? (<><p>Điều khoản chung Phase 1. Giá ghi “từ” là giá tham khảo và được xác nhận trước khi đặt. Booking chỉ được xác nhận sau khi TMP Travel liên hệ và thanh toán (nếu có) được xác minh. Quy định hủy và hoàn tiền xem tại Chính sách hủy & hoàn tiền. Điều khoản sẽ được hoàn thiện với cố vấn pháp lý trước khi kinh doanh chính thức.</p><p>Liên hệ: +84 844 232 144.</p></>) : (<><p>Generic Phase 1 terms. Prices shown as “from” are reference prices and are confirmed before booking. A booking is confirmed only after TMP Travel contacts you and payment (where applicable) is verified. Cancellation and refund rules are in the Cancellation & Refund Policy. These terms will be finalised with legal counsel before live trading.</p><p>Contact: +84 844 232 144.</p></>)}
      </div>
    </div>
  );
}
