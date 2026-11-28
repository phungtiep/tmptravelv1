/**
 * Payment adapter — one interface, many providers.
 *
 * Providers: VNPay, MoMo, ZaloPay, Stripe, Bank Transfer, Pay on Arrival.
 * Phase 1 ships a SANDBOX / MOCK provider only, clearly labelled. It must
 * NEVER fake a successful production transaction: mock results are marked
 * `sandbox: true` and are disabled when NODE_ENV=production unless an
 * explicit provider key is configured.
 *
 * Real provider integration (Phase 3) means implementing PaymentProvider
 * against the provider's real API and verifying the result server-side
 * (return URL + webhook signature) before marking a booking paid.
 */
export type PaymentMethod =
  | "vnpay"
  | "momo"
  | "zalopay"
  | "stripe"
  | "bank_transfer"
  | "pay_on_arrival";

export const PAYMENT_METHODS: { id: PaymentMethod; labelEn: string; labelVi: string }[] = [
  { id: "vnpay", labelEn: "VNPay", labelVi: "VNPay" },
  { id: "momo", labelEn: "MoMo", labelVi: "MoMo" },
  { id: "zalopay", labelEn: "ZaloPay", labelVi: "ZaloPay" },
  { id: "stripe", labelEn: "Card (Stripe)", labelVi: "Thẻ (Stripe)" },
  { id: "bank_transfer", labelEn: "Bank transfer", labelVi: "Chuyển khoản" },
  { id: "pay_on_arrival", labelEn: "Pay on arrival", labelVi: "Thanh toán khi đến" },
];

export interface PaymentRequest {
  bookingCode: string;
  amountVnd: number;
  method: PaymentMethod;
  customerName: string;
  customerEmail?: string;
}

export interface PaymentResult {
  status: "pending" | "paid" | "failed";
  providerReference?: string;
  redirectUrl?: string;
  /** True for sandbox/mock results — never treat as a real payment. */
  sandbox: boolean;
  message: string;
}

export interface PaymentProvider {
  readonly method: PaymentMethod;
  readonly configured: boolean;
  createPayment(req: PaymentRequest): Promise<PaymentResult>;
  /** Verify a provider callback/webhook signature. Stub in Phase 1. */
  verifyCallback(payload: Record<string, unknown>): boolean;
}

/** Sandbox/mock provider — demo only. */
class MockProvider implements PaymentProvider {
  readonly method: PaymentMethod;
  readonly configured = false;
  constructor(method: PaymentMethod) {
    this.method = method;
  }
  async createPayment(req: PaymentRequest): Promise<PaymentResult> {
    if (process.env.NODE_ENV === "production") {
      return {
        status: "failed",
        sandbox: true,
        message:
          "Mock payments are disabled in production. Configure a real provider key first.",
      };
    }
    if (req.method === "bank_transfer" || req.method === "pay_on_arrival") {
      return {
        status: "pending",
        sandbox: true,
        message:
          "Awaiting manual confirmation. Bank transfer / pay-on-arrival bookings stay 'awaiting_payment' until TMP Travel confirms receipt.",
      };
    }
    return {
      status: "pending",
      sandbox: true,
      redirectUrl: `/booking/confirmation?code=${req.bookingCode}&mock=1`,
      message:
        "SANDBOX ONLY — no real charge was made. Connect a real VNPay/MoMo/ZaloPay/Stripe merchant account to take live payments.",
    };
  }
  verifyCallback(): boolean {
    // TODO Phase 3: verify provider signature (e.g. VNPay SecureHash, MoMo
    // signature, Stripe webhook signature) before trusting any callback.
    return false;
  }
}

export function getPaymentProvider(method: PaymentMethod): PaymentProvider {
  // Phase 3: return real providers when their env keys exist, e.g.
  // VNPAY_TMN_CODE / VNPAY_HASH_SECRET, MOMO_PARTNER_CODE, etc.
  return new MockProvider(method);
}

export function isLivePaymentsConfigured(): boolean {
  return Boolean(
    process.env.VNPAY_TMN_CODE ||
      process.env.MOMO_PARTNER_CODE ||
      process.env.ZALOPAY_APP_ID ||
      process.env.STRIPE_SECRET_KEY,
  );
}
