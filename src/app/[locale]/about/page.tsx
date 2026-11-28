import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isVi = locale === "vi";
  return {
    title: isVi ? "Về chúng tôi" : "About Us",
    description: isVi ? "Về chúng tôi — TMP Travel." : "About Us — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/about` },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{isVi ? "Về chúng tôi" : "About Us"}</h1>
      <div className="prose mt-6 space-y-4 text-gray-700">
        {isVi ? (<><p>TMP Travel là nền tảng đặt dịch vụ du lịch Việt Nam. Chúng tôi bán tour trong ngày, tour riêng nhiều ngày, vé tham quan, xe riêng có tài xế và đưa đón sân bay — đặt online, xác nhận qua điện thoại hoặc WhatsApp.</p><h2 className="text-xl font-bold text-gray-900">Chúng tôi làm gì</h2><p>Tour tại TP. Hồ Chí Minh, Củ Chi, Miền Tây, Mũi Né, Phan Thiết, Đà Lạt và Nha Trang; xe riêng 4–45 chỗ; đưa đón sân bay Tân Sơn Nhất và Cam Ranh.</p><h2 className="text-xl font-bold text-gray-900">Liên hệ</h2><p>Hotline +84 844 232 144 — WhatsApp https://wa.me/84844232144.</p></>) : (<><p>TMP Travel is a Vietnam travel booking platform. We sell day tours, multi-day private tours, attraction tickets, private cars with drivers and airport transfers — booked online, confirmed by our team by phone or WhatsApp.</p><h2 className="text-xl font-bold text-gray-900">What we do</h2><p>Tours in Ho Chi Minh City, Cu Chi, the Mekong Delta, Mui Ne, Phan Thiet, Da Lat and Nha Trang; private cars from 4 to 45 seats; airport transfers at Tan Son Nhat and Cam Ranh.</p><h2 className="text-xl font-bold text-gray-900">Contact</h2><p>Hotline +84 844 232 144 — WhatsApp https://wa.me/84844232144.</p></>)}
      </div>
    </div>
  );
}
