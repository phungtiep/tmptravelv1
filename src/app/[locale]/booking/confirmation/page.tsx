"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { HOTLINE_DISPLAY, HOTLINE_TEL, WHATSAPP_URL } from "@/lib/constants";
import type { BookingRecord } from "@/lib/bookings";

function ConfirmationContent({ locale }: { locale: string }) {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") ?? "";
  // Read the just-created booking from sessionStorage synchronously at
  // render time (set by the checkout page before redirecting here).
  const [booking, setBooking] = useState<BookingRecord | null>(() => {
    if (typeof window === "undefined" || !code) return null;
    try {
      const cached = sessionStorage.getItem(`tmp-booking-${code}`);
      return cached ? (JSON.parse(cached) as BookingRecord) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(() => Boolean(code) && booking === null);

  useEffect(() => {
    if (!code || booking) return;
    fetch(`/api/bookings?code=${encodeURIComponent(code)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: unknown) => {
        if (data && typeof data === "object" && "code" in data) {
          setBooking(data as BookingRecord);
        }
      })
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, [code, booking]);

  const isVi = locale === "vi";
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-center">
      <CheckCircle2 className="mx-auto h-16 w-16 text-teal-600" />
      <h1 className="mt-4 text-3xl font-extrabold text-gray-900">
        {isVi ? "Đặt chỗ thành công!" : "Booking confirmed!"}
      </h1>
      <p className="mt-2 text-gray-600">
        {isVi
          ? "Mã booking của bạn — vui lòng lưu lại. TMP Travel sẽ liên hệ xác nhận qua điện thoại / WhatsApp."
          : "Your booking code — please save it. TMP Travel will contact you to confirm by phone / WhatsApp."}
      </p>
      <p className="mx-auto mt-6 w-fit rounded-2xl bg-brand-50 px-6 py-4 text-2xl font-black tracking-widest text-brand-700">
        {code || "—"}
      </p>
      {loading ? (
        <p className="mt-4 text-sm text-gray-500">Loading…</p>
      ) : booking ? (
        <div className="mt-6 rounded-2xl border bg-white p-5 text-left shadow-sm">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-gray-500">{isVi ? "Khách" : "Guest"}</dt><dd className="font-semibold">{booking.customerName}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">{isVi ? "Điện thoại" : "Phone"}</dt><dd className="font-semibold">{booking.customerPhone}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">{isVi ? "Trạng thái" : "Status"}</dt><dd className="font-semibold">{booking.status}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">{isVi ? "Tổng tiền (VND)" : "Total (VND)"}</dt><dd className="font-semibold">{booking.totalVnd.toLocaleString("vi-VN")} ₫</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">{isVi ? "Thanh toán" : "Payment"}</dt><dd className="font-semibold">{booking.paymentMethod}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-gray-500">
            {isVi
              ? "Thanh toán online đang ở chế độ sandbox — chưa thu tiền thật. Vui lòng chờ xác nhận từ TMP Travel."
              : "Online payment is in sandbox mode — no real money was taken. Please wait for TMP Travel's confirmation."}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-gray-500">
          {isVi
            ? "Không tải được chi tiết booking trên thiết bị này — mã booking ở trên vẫn hợp lệ."
            : "Booking details could not be loaded on this device — the code above is still valid."}
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={HOTLINE_TEL} className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white">
          <Phone className="h-4 w-4" /> {HOTLINE_DISPLAY}
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-bold text-white">
          WhatsApp
        </a>
        <Link href={`/${locale}`} className="rounded-full border px-5 py-2.5 text-sm font-bold text-gray-700">
          {isVi ? "Về trang chủ" : "Back to home"}
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-4 py-12">Loading…</div>}>
      <ConfirmationInner params={params} />
    </Suspense>
  );
}

async function ConfirmationInner({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ConfirmationContent locale={locale} />;
}
