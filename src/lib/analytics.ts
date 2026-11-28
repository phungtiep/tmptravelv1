/**
 * Analytics event stubs — GTM / GA4 / Google Ads, env-gated.
 * Events are only pushed when the matching env var is set; otherwise they
 * are no-ops (dev). `purchase` must only be fired after a VERIFIED payment,
 * never on opening the confirmation page. Dedupe by transaction_id.
 */
export type AnalyticsEvent =
  | "page_view"
  | "view_item"
  | "search"
  | "select_item"
  | "begin_checkout"
  | "add_payment_info"
  | "purchase"
  | "generate_lead"
  | "click_call"
  | "click_whatsapp"
  | "submit_booking_form";

const firedPurchases = new Set<string>();

function push(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!gtmId && !gaId) return; // analytics not configured — no-op
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...params });
}

export const analytics = {
  pageView: (path: string) => push("page_view", { page_path: path }),
  viewItem: (id: string, name: string, priceVnd?: number | null) =>
    push("view_item", { item_id: id, item_name: name, value: priceVnd ?? undefined, currency: "VND" }),
  search: (term: string) => push("search", { search_term: term }),
  selectItem: (id: string, name: string) =>
    push("select_item", { item_id: id, item_name: name }),
  beginCheckout: (id: string, value: number) =>
    push("begin_checkout", { item_id: id, value, currency: "VND" }),
  addPaymentInfo: (method: string) => push("add_payment_info", { payment_type: method }),
  /** Fire ONLY after backend/webhook confirms the payment. Deduped. */
  purchase: (transactionId: string, value: number, items: string[]) => {
    if (firedPurchases.has(transactionId)) return;
    firedPurchases.add(transactionId);
    push("purchase", { transaction_id: transactionId, value, currency: "VND", items });
  },
  generateLead: (source: string) => push("generate_lead", { source }),
  clickCall: () => push("click_call", {}),
  clickWhatsapp: () => push("click_whatsapp", {}),
  submitBookingForm: (id: string) => push("submit_booking_form", { item_id: id }),
};
