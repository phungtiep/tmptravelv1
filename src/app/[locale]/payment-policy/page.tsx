import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isVi = locale === "vi";
  return {
    title: isVi ? "Chính sách thanh toán" : "Payment Policy",
    description: isVi ? "Chính sách thanh toán — TMP Travel." : "Payment Policy — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/payment-policy` },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{isVi ? "Chính sách thanh toán" : "Payment Policy"}</h1>
      <div className="prose mt-6 space-y-4 text-gray-700">
        {isVi ? (<><p>Thanh toán Phase 1 đang ở chế độ sandbox/demo — chưa thu tiền thật online. Các phương thức sẽ hỗ trợ khi có tài khoản merchant: VNPay, MoMo, ZaloPay, Stripe (thẻ), chuyển khoản và thanh toán khi đến. Booking chuyển khoản / thanh toán khi đến ở trạng thái “chờ thanh toán” cho đến khi TMP Travel xác nhận đã nhận. Thanh toán chỉ được coi là thành công sau khi backend/webhook xác minh — không dựa vào trình duyệt.</p><p>Liên hệ: +84 844 232 144.</p></>) : (<><p>Phase 1 payments run in sandbox/demo mode — no real money is taken online yet. Supported methods once merchant accounts are connected: VNPay, MoMo, ZaloPay, Stripe (card), bank transfer and pay on arrival. Bank-transfer and pay-on-arrival bookings stay “awaiting payment” until TMP Travel confirms receipt. A payment is only treated as successful after backend/webhook verification — never from the browser alone.</p><p>Contact: +84 844 232 144.</p></>)}
      </div>
    </div>
  );
}
