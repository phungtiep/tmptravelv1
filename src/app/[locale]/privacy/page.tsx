import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isVi = locale === "vi";
  return {
    title: isVi ? "Chính sách bảo mật" : "Privacy Policy",
    description: isVi ? "Chính sách bảo mật — TMP Travel." : "Privacy Policy — TMP Travel.",
    alternates: { canonical: `${SITE_URL}/${locale}/privacy` },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{isVi ? "Chính sách bảo mật" : "Privacy Policy"}</h1>
      <div className="prose mt-6 space-y-4 text-gray-700">
        {isVi ? (<><p>Đây là thông báo bảo mật chung của Phase 1. TMP Travel chỉ thu thập thông tin bạn cung cấp khi đặt chỗ (tên, điện thoại, email, chi tiết chuyến đi) và dùng để thực hiện booking và liên hệ với bạn. Chúng tôi không bán dữ liệu cá nhân. Chính sách đầy đủ, gồm lưu trữ dữ liệu, cookie và quyền của bạn, sẽ được đăng sau khi rà soát với cố vấn pháp lý — không bịa thông tin pháp lý.</p><p>Liên hệ: +84 844 232 144.</p></>) : (<><p>This is a generic Phase 1 privacy notice. TMP Travel collects only the information you provide when booking (name, phone, email, trip details) and uses it to fulfil your booking and contact you about it. We do not sell your personal data. A full policy, including data retention, cookies and your rights, will be published once reviewed with legal counsel — no legal facts are invented here.</p><p>Contact: +84 844 232 144.</p></>)}
      </div>
    </div>
  );
}
