import { NextResponse } from "next/server";
import {
  bookingSchema,
  calculateTotal,
  findBookingByCode,
  saveBooking,
} from "@/lib/bookings";

/**
 * POST /api/bookings — create a booking.
 * Price is re-validated server-side from the catalogue; any client-sent
 * price is ignored. Guest checkout allowed (no auth required).
 * If Supabase is configured, the booking is inserted there; otherwise it
 * is persisted to the gitignored .data/bookings.json store (dev only).
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const input = parsed.data;
  const total = calculateTotal(input);
  if (total === null) {
    return NextResponse.json(
      {
        error:
          "One of the selected products is quote-only or unknown — price must be confirmed by TMP Travel before booking.",
      },
      { status: 400 },
    );
  }
  try {
    const record = await saveBooking(input, total);
    return NextResponse.json(record, { status: 201 });
  } catch (err) {
    console.error("Booking save failed:", err);
    return NextResponse.json({ error: "Could not save booking" }, { status: 500 });
  }
}

/** GET /api/bookings?code=TMP-... — look up a booking by its code. */
export async function GET(req: Request) {
  const code = new URL(req.url).searchParams.get("code");
  if (!code) {
    return NextResponse.json({ error: "Missing ?code=" }, { status: 400 });
  }
  const booking = await findBookingByCode(code);
  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }
  return NextResponse.json(booking);
}
