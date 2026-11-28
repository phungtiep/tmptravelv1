"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Locale } from "@/lib/constants";
import type { Product } from "@/lib/data/products";
import { VEHICLES } from "@/lib/data/products";
import { PAYMENT_METHODS } from "@/lib/payments/adapter";
import { t } from "@/lib/i18n";
import { Price } from "@/components/CurrencyProvider";
import { analytics } from "@/lib/analytics";

const formSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Valid email required").optional().or(z.literal("")),
  customerPhone: z.string().min(8, "Phone is required"),
  notes: z.string().max(1000).optional(),
  paymentMethod: z.enum(["vnpay", "momo", "zalopay", "stripe", "bank_transfer", "pay_on_arrival"]),
  tripType: z.enum(["one_way", "round_trip", "hourly", "daily"]).optional(),
  pickup: z.string().optional(),
  dropoff: z.string().optional(),
  vehicleType: z.string().optional(),
  luggage: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CheckoutForm({
  product,
  locale,
  initial,
}: {
  product: Product;
  locale: Locale;
  initial: { date: string; time: string; guests: number; quantity: number };
}) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isCar = product.category === "car" || product.category === "transfer";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      notes: "",
      paymentMethod: "pay_on_arrival",
      tripType: "one_way",
      pickup: "",
      dropoff: "",
      vehicleType: VEHICLES[2].id,
      luggage: 2,
    },
  });

  const unit =
    product.priceUnit === "group" || product.priceUnit === "leg"
      ? initial.quantity
      : initial.guests * initial.quantity;
  const estimated =
    product.priceVnd === null ? null : product.priceVnd * unit;

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    setSubmitting(true);
    analytics.submitBookingForm(product.slug);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              productSlug: product.slug,
              date: initial.date,
              time: initial.time,
              guests: initial.guests,
              quantity: initial.quantity,
              tripType: isCar ? values.tripType : undefined,
              pickup: isCar ? values.pickup : undefined,
              dropoff: isCar ? values.dropoff : undefined,
              vehicleType: isCar ? values.vehicleType : undefined,
              luggage: isCar ? values.luggage : undefined,
            },
          ],
          customerName: values.customerName,
          customerEmail: values.customerEmail,
          customerPhone: values.customerPhone,
          notes: values.notes,
          paymentMethod: values.paymentMethod,
          locale,
        }),
      });
      const data: unknown = await res.json();
      if (!res.ok) {
        const msg =
          data && typeof data === "object" && "error" in data
            ? String((data as { error: unknown }).error)
            : "Booking failed";
        setServerError(msg);
        return;
      }
      const code =
        data && typeof data === "object" && "code" in data
          ? String((data as { code: unknown }).code)
          : "";
      try {
        sessionStorage.setItem(
          `tmp-booking-${code}`,
          JSON.stringify(data),
        );
      } catch {
        /* ignore */
      }
      router.push(`/${locale}/booking/confirmation?code=${encodeURIComponent(code)}`);
    } catch {
      setServerError(
        locale === "vi" ? "Lỗi mạng. Vui lòng thử lại." : "Network error. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">
          {locale === "vi" ? "Thông tin khách hàng" : "Guest information"}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          {locale === "vi"
            ? "Đặt chỗ mà không cần đăng ký tài khoản."
            : "Book as a guest — no account required."}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-gray-700">
              {locale === "vi" ? "Họ tên *" : "Full name *"}
            </span>
            <input {...register("customerName")} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
            {errors.customerName ? <span className="text-xs text-red-600">{errors.customerName.message}</span> : null}
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-gray-700">
              {locale === "vi" ? "Số điện thoại *" : "Phone *"}
            </span>
            <input {...register("customerPhone")} type="tel" className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
            {errors.customerPhone ? <span className="text-xs text-red-600">{errors.customerPhone.message}</span> : null}
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-sm font-semibold text-gray-700">Email</span>
            <input {...register("customerEmail")} type="email" className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
            {errors.customerEmail ? <span className="text-xs text-red-600">{errors.customerEmail.message}</span> : null}
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-sm font-semibold text-gray-700">
              {locale === "vi" ? "Ghi chú" : "Notes"}
            </span>
            <textarea {...register("notes")} rows={3} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
          </label>
        </div>
      </section>

      {isCar ? (
        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">
            {locale === "vi" ? "Chi tiết chuyến xe" : "Trip details"}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-700">{t(locale, "pickup")}</span>
              <input {...register("pickup")} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-700">{t(locale, "dropoff")}</span>
              <input {...register("dropoff")} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-700">
                {locale === "vi" ? "Loại chuyến" : "Trip type"}
              </span>
              <select {...register("tripType")} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500">
                <option value="one_way">{locale === "vi" ? "Một chiều" : "One-way"}</option>
                <option value="round_trip">{locale === "vi" ? "Khứ hồi" : "Round-trip"}</option>
                <option value="hourly">{locale === "vi" ? "Thuê theo giờ" : "Hourly"}</option>
                <option value="daily">{locale === "vi" ? "Thuê theo ngày" : "Daily"}</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-700">{t(locale, "vehicle")}</span>
              <select {...register("vehicleType")} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500">
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {locale === "vi" ? v.nameVi : v.nameEn} — {v.seats - 1}{" "}
                    {locale === "vi" ? "khách" : "pax"}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-700">{t(locale, "luggage")}</span>
              <input {...register("luggage", { valueAsNumber: true })} type="number" min={0} max={30} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
            </label>
          </div>
        </section>
      ) : null}

      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">
          {locale === "vi" ? "Thanh toán" : "Payment"}
        </h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {PAYMENT_METHODS.map((m) => (
            <label key={m.id} className="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium hover:border-brand-500">
              <input type="radio" value={m.id} {...register("paymentMethod")} className="accent-brand-600" />
              {locale === "vi" ? m.labelVi : m.labelEn}
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs text-gray-500">
          {locale === "vi"
            ? "Phase 1: thanh toán online đang ở chế độ sandbox/demo — chưa thu tiền thật. VNPay/MoMo/ZaloPay/Stripe cần key merchant thật để bật."
            : "Phase 1: online payments run in sandbox/demo mode — no real money is taken. VNPay/MoMo/ZaloPay/Stripe need real merchant keys to go live."}
        </p>
      </section>

      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-gray-700">{t(locale, "total")}</span>
          <span className="text-2xl font-extrabold text-brand-700">
            {estimated === null ? (
              <span className="text-base">{t(locale, "quote_note")}</span>
            ) : (
              <Price vnd={estimated} locale={locale} />
            )}
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-500">
          {locale === "vi"
            ? "Tổng tiền hiển thị là ước tính — server xác thực lại giá trước khi tạo booking."
            : "Shown total is an estimate — the server re-validates the price before creating the booking."}
        </p>
        {serverError ? <p className="mt-3 text-sm font-medium text-red-600">{serverError}</p> : null}
        <button
          type="submit"
          disabled={submitting}
          className="mt-4 w-full rounded-xl bg-cta-500 py-3 text-base font-bold text-white hover:bg-cta-600 disabled:opacity-50"
        >
          {submitting
            ? locale === "vi"
              ? "Đang tạo booking…"
              : "Creating booking…"
            : locale === "vi"
              ? "Xác nhận đặt chỗ"
              : "Confirm booking"}
        </button>
      </section>
    </form>
  );
}
