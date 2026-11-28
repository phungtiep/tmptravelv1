import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isVi = locale === "vi";
  return {
    title: isVi ? "Chính sách đặt chỗ" : "Booking Policy",
    description: isVi ? "Chính sách đặt chỗ — TMP Travel." : "Booking Policy — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/booking-policy` },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{isVi ? "Chính sách đặt chỗ" : "Booking Policy"}</h1>
      <div className="prose mt-6 space-y-4 text-gray-700">
        {isVi ? (<><p>Có thể đặt chỗ mà không cần tài khoản. Giá được xác thực lại từ server khi đặt; tổng tiền ở trang thanh toán là ước tính cho đến khi được xác nhận. TMP Travel xác nhận mọi booking qua điện thoại hoặc WhatsApp và có thể yêu cầu đặt cọc với một số dịch vụ. Vui lòng có mặt đúng giờ tại điểm đón; tài xế chờ tối đa 15 phút trừ khi có thỏa thuận khác.</p><p>Liên hệ: +84 844 232 144.</p></>) : (<><p>Bookings can be made as a guest — no account is required. Prices are re-validated server-side at booking; the total shown at checkout is an estimate until confirmed. TMP Travel confirms every booking by phone or WhatsApp and may request a deposit for some services. Please arrive at the pickup point on time; drivers wait up to 15 minutes unless otherwise agreed.</p><p>Contact: +84 844 232 144.</p></>)}
      </div>
    </div>
  );
}
