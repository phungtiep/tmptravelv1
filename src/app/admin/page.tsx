import type { Metadata } from "next";
import Link from "next/link";
import { CAR_ROUTES, PRODUCTS, PROMOTIONS, VEHICLES } from "@/lib/data/products";
import { listLocalBookings } from "@/lib/bookings";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export const metadata: Metadata = {
  title: "Admin — TMP Travel",
  robots: { index: false, follow: false },
};

/** Admin dashboard — Phase 1: read-only demo management, clearly labelled.
 *  Real admin auth (Supabase Auth + admin role) is Phase 4 work. */
export const instant = false;

export default async function AdminPage() {
  const bookings = await listLocalBookings();
  const revenue = bookings
    .filter((b) => ["paid", "confirmed", "completed"].includes(b.status))
    .reduce((sum, b) => sum + b.totalVnd, 0);
  const pending = bookings.filter((b) =>
    ["pending", "awaiting_payment"].includes(b.status),
  ).length;

  const stat = (label: string, value: string | number) => (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-extrabold text-gray-900">{value}</p>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          DEMO — read-only in Phase 1 · Supabase {isSupabaseConfigured() ? "configured" : "not configured"}
        </span>
      </div>
      <p className="mt-2 text-sm text-gray-600">
        Admin login/roles are not enforced yet — protect this route with Supabase Auth + an admin role before going live (see README).
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stat("Total bookings (local store)", bookings.length)}
        {stat("Revenue (paid/confirmed, VND)", revenue.toLocaleString("vi-VN"))}
        {stat("Awaiting confirmation", pending)}
        {stat("Demo products", PRODUCTS.length)}
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-gray-900">Bookings</h2>
        {bookings.length === 0 ? (
          <p className="mt-3 rounded-2xl border bg-white p-5 text-gray-600">
            No bookings yet in the local store. Create one via the checkout flow — it will appear here (dev only; Supabase in production).
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-2xl border bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Total (VND)</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Created</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.code} className="border-t">
                    <td className="px-4 py-3 font-mono font-bold">{b.code}</td>
                    <td className="px-4 py-3">{b.customerName}</td>
                    <td className="px-4 py-3">{b.customerPhone}</td>
                    <td className="px-4 py-3">{b.totalVnd.toLocaleString("vi-VN")}</td>
                    <td className="px-4 py-3">{b.status}</td>
                    <td className="px-4 py-3">{new Date(b.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-gray-900">Products (demo catalogue)</h2>
        <div className="mt-3 overflow-x-auto rounded-2xl border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price (VND)</th>
                <th className="px-4 py-3">Pricing</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="px-4 py-3 font-semibold">{p.nameEn}</td>
                  <td className="px-4 py-3">{p.category}</td>
                  <td className="px-4 py-3">{p.priceVnd === null ? "—" : p.priceVnd.toLocaleString("vi-VN")}</td>
                  <td className="px-4 py-3">{p.priceKind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Vehicles</h2>
          <ul className="mt-3 space-y-2">
            {VEHICLES.map((v) => (
              <li key={v.id} className="rounded-xl border bg-white px-4 py-3 text-sm shadow-sm">
                <span className="font-semibold">{v.nameEn}</span> — {v.seats} seats incl. driver ({v.seats - 1} pax), {v.luggage} bags
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Car routes</h2>
          <ul className="mt-3 space-y-2">
            {CAR_ROUTES.map((r) => (
              <li key={r.id} className="rounded-xl border bg-white px-4 py-3 text-sm shadow-sm">
                <span className="font-semibold">{r.fromEn} → {r.toEn}</span> — {r.priceVnd === null ? "quote" : `${r.priceVnd.toLocaleString("vi-VN")} ₫ / leg`} ({r.priceKind})
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Promotions (demo)</h2>
          <ul className="mt-3 space-y-2">
            {PROMOTIONS.map((p) => (
              <li key={p.code} className="rounded-xl border bg-white px-4 py-3 text-sm shadow-sm">
                <span className="font-semibold">{p.code}</span> — {p.discountPct}% off · until {p.validUntil}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="mt-8 text-sm">
        <Link href="/en" className="font-semibold text-brand-600 hover:underline">← Back to site</Link>
      </p>
    </div>
  );
}
