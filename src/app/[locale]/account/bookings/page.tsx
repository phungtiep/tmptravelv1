"use client";

import { useState } from "react";
import Link from "next/link";
import type { BookingRecord } from "@/lib/bookings";

/** My Bookings — look up a booking by its code (guest lookup, Phase 1). */
export default function MyBookingsPage() {
  const [code, setCode] = useState("");
  const [booking, setBooking] = useState<BookingRecord | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBooking(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings?code=${encodeURIComponent(code.trim())}`);
      if (!res.ok) {
        setError("Booking not found. Check the code and try again.");
        return;
      }
      setBooking((await res.json()) as BookingRecord);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900">My Bookings</h1>
      <p className="mt-2 text-gray-600">
        Enter your booking code (e.g. TMP-20261128-XXXX) to see its status.
      </p>
      <form onSubmit={lookup} className="mt-6 flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="TMP-YYYYMMDD-XXXX"
          className="w-full rounded-xl border px-4 py-3 text-sm uppercase outline-none focus:border-brand-500"
        />
        <button type="submit" disabled={loading} className="shrink-0 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-50">
          Look up
        </button>
      </form>
      {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}
      {booking ? (
        <div className="mt-6 rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-xl font-black tracking-widest text-brand-700">{booking.code}</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-gray-500">Guest</dt><dd className="font-semibold">{booking.customerName}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Status</dt><dd className="font-semibold">{booking.status}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Total (VND)</dt><dd className="font-semibold">{booking.totalVnd.toLocaleString("vi-VN")} ₫</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Payment</dt><dd className="font-semibold">{booking.paymentMethod}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Created</dt><dd className="font-semibold">{new Date(booking.createdAt).toLocaleString()}</dd></div>
          </dl>
          <Link href="/en/booking/confirmation" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline">
            View confirmation page
          </Link>
        </div>
      ) : null}
    </div>
  );
}
