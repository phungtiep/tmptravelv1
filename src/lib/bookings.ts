import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import { findProduct } from "./data/products";
import { getSupabaseServer } from "./supabase/server";

export const BOOKING_STATUSES = [
  "pending",
  "awaiting_payment",
  "paid",
  "confirmed",
  "cancelled",
  "completed",
  "refunded",
] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const bookingItemSchema = z.object({
  productSlug: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  time: z.string().optional(),
  packageName: z.string().optional(),
  guests: z.number().int().min(1).max(45),
  quantity: z.number().int().min(1).max(45).default(1),
  tripType: z.enum(["one_way", "round_trip", "hourly", "daily"]).optional(),
  pickup: z.string().optional(),
  dropoff: z.string().optional(),
  vehicleType: z.string().optional(),
  luggage: z.number().int().min(0).max(30).optional(),
});

export const bookingSchema = z.object({
  items: z.array(bookingItemSchema).min(1).max(5),
  customerName: z.string().min(2).max(120),
  customerEmail: z.string().email().optional().or(z.literal("")),
  customerPhone: z.string().min(8).max(20),
  notes: z.string().max(1000).optional(),
  paymentMethod: z.enum([
    "vnpay",
    "momo",
    "zalopay",
    "stripe",
    "bank_transfer",
    "pay_on_arrival",
  ]),
  locale: z.enum(["en", "vi"]).default("en"),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export interface BookingRecord extends BookingInput {
  code: string;
  totalVnd: number;
  status: BookingStatus;
  createdAt: string;
  source: "supabase" | "local";
}

/** Booking code: TMP-YYYYMMDD-XXXX (random suffix). Generated server-side only. */
export function generateBookingCode(now = new Date()): string {
  const ymd = now.toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `TMP-${ymd}-${suffix}`;
}

/**
 * Re-validate price server-side from the catalogue. NEVER trust a price
 * sent by the frontend. Returns the total in VND, or null if a product is
 * quote-only (priceVND null) or unknown.
 */
export function calculateTotal(input: BookingInput): number | null {
  let total = 0;
  for (const item of input.items) {
    const product = findProduct(item.productSlug);
    if (!product || product.priceVnd === null) return null;
    const unit = product.priceUnit === "group" || product.priceUnit === "leg"
      ? item.quantity
      : item.guests * item.quantity;
    total += product.priceVnd * unit;
    if (item.tripType === "round_trip") total += product.priceVnd * unit; // return leg
  }
  return total;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

async function readLocalBookings(): Promise<BookingRecord[]> {
  try {
    const raw = await fs.readFile(BOOKINGS_FILE, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BookingRecord[]) : [];
  } catch {
    return [];
  }
}

export async function saveBooking(
  input: BookingInput,
  totalVnd: number,
): Promise<BookingRecord> {
  const record: BookingRecord = {
    ...input,
    code: generateBookingCode(),
    totalVnd,
    status:
      input.paymentMethod === "pay_on_arrival" ||
      input.paymentMethod === "bank_transfer"
        ? "awaiting_payment"
        : "pending",
    createdAt: new Date().toISOString(),
    source: "local",
  };

  const supabase = getSupabaseServer();
  if (supabase) {
    const { error } = await supabase.from("bookings").insert({
      code: record.code,
      customer_name: input.customerName,
      customer_email: input.customerEmail || null,
      customer_phone: input.customerPhone,
      notes: input.notes ?? null,
      total_vnd: totalVnd,
      status: record.status,
      payment_method: input.paymentMethod,
      locale: input.locale,
      items: input.items,
    });
    if (!error) {
      record.source = "supabase";
      return record;
    }
    console.error("Supabase booking insert failed, falling back to local:", error.message);
  }

  // Dev fallback: gitignored local JSON store (never in production).
  await fs.mkdir(DATA_DIR, { recursive: true });
  const all = await readLocalBookings();
  all.push(record);
  await fs.writeFile(BOOKINGS_FILE, JSON.stringify(all, null, 2), "utf-8");
  return record;
}

export async function findBookingByCode(code: string): Promise<BookingRecord | null> {
  const supabase = getSupabaseServer();
  if (supabase) {
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .eq("code", code)
      .maybeSingle();
    if (data) {
      return {
        code: data.code as string,
        totalVnd: data.total_vnd as number,
        status: data.status as BookingStatus,
        createdAt: data.created_at as string,
        source: "supabase",
        items: (data.items as BookingInput["items"]) ?? [],
        customerName: data.customer_name as string,
        customerEmail: (data.customer_email as string) ?? "",
        customerPhone: data.customer_phone as string,
        notes: (data.notes as string) ?? "",
        paymentMethod: data.payment_method as BookingInput["paymentMethod"],
        locale: (data.locale as "en" | "vi") ?? "en",
      };
    }
  }
  const all = await readLocalBookings();
  return all.find((b) => b.code === code) ?? null;
}

export async function listLocalBookings(): Promise<BookingRecord[]> {
  return readLocalBookings();
}
