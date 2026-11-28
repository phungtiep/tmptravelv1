import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isVi = locale === "vi";
  return {
    title: isVi ? "Chính sách hủy & hoàn tiền" : "Cancellation & Refund Policy",
    description: isVi ? "Chính sách hủy & hoàn tiền — TMP Travel." : "Cancellation & Refund Policy — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/cancellation` },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{isVi ? "Chính sách hủy & hoàn tiền" : "Cancellation & Refund Policy"}</h1>
      <div className="prose mt-6 space-y-4 text-gray-700">
        {isVi ? (<><p>Hủy miễn phí đến 24 giờ trước giờ khởi hành cho hầu hết tour và xe. Trong vòng 24 giờ, booking không được hoàn tiền. Vé sau khi phát hành không được hoàn; có thể đổi ngày đến 24 giờ trước. Tiền hoàn (nếu có) được trả về phương thức thanh toán gốc. Liên hệ hotline +84 844 232 144 để hủy.</p><p>Đây là chính sách chung Phase 1 — nội dung cuối cùng chờ Thuy xác nhận.</p></>) : (<><p>Free cancellation up to 24 hours before the start time for most tours and car bookings. Within 24 hours, the booking is non-refundable. Tickets, once issued, are non-refundable; date changes may be allowed up to 24 hours before. Refunds, where due, are processed to the original payment method. Contact the hotline +84 844 232 144 to cancel.</p><p>This is a generic Phase 1 policy — final wording to be confirmed by Thuy.</p></>)}
      </div>
    </div>
  );
}
