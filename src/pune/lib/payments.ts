import {
  Timestamp,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db, getClientAuth } from "@/pune/lib/firebase";
import type { CityId } from "@/pune/types/booking";

export const CLOUD_FUNCTIONS_BASE_URL =
  "https://us-central1-xerodirt-472ee.cloudfunctions.net";

export const PENDING_PAYMENT_STORAGE_KEY = "xerodirt_pending_payment";

export type PaymentChoice = "full" | "advance" | "remaining";
export type SelectedPaymentMode = "full" | "advance" | "pay_after_service";
export type OrderPaymentType =
  | "full_online"
  | "partial_advance"
  | "pay_after_service";

export interface PaymentRulesConfig {
  enabled: boolean;
  minOnlinePaymentThreshold: number;
  highValueThreshold: number;
  advancePercentage: number;
  loadedFromServer: boolean;
}

export interface OnlineDiscountRule {
  minOrderAmount: number;
  discountAmount: number;
  applicableServices?: string[];
  label?: string;
}

export interface OnlineDiscountConfig {
  enabled: boolean;
  rules: OnlineDiscountRule[];
  loadedFromServer: boolean;
}

export interface PaymentConfigBundle {
  paymentRules: PaymentRulesConfig;
  onlineDiscount: OnlineDiscountConfig;
}

export interface OrderServiceItem {
  name: string;
  price: number;
  quantity: number;
}

export interface CreateOrderInput {
  city: CityId;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  pincode: string;
  services: OrderServiceItem[];
  totalPrice: number;
  notes: string;
  preferredSlot: string;
  scheduledDate: string; // YYYY-MM-DD
  paymentType: OrderPaymentType;
}

export interface CreatedOrderResult {
  orderId: string;
  customerId: string;
  completionPin: string;
  totalPrice: number;
  city: CityId;
  status: "pending";
  paymentType: OrderPaymentType;
}

export interface InitiatePaymentResponse {
  redirectUrl?: string;
  merchantTransactionId?: string;
  phonepeOrderId?: string;
  orderId?: string;
  amount?: number;
  paymentType?: string;
  token?: string;
  error?: string;
  message?: string;
}

export type VerifyPaymentStatus =
  | "completed"
  | "advance_paid"
  | "pending"
  | "failed";

export interface VerifyPaymentResponse {
  success: boolean;
  paymentStatus: VerifyPaymentStatus;
  paymentType?: string;
  paymentId?: string;
  paymentMethod?: string;
  amount?: number;
  error?: string;
  message?: string;
}

export interface PendingPaymentSession {
  orderId: string;
  merchantTransactionId: string;
  paymentChoice: PaymentChoice;
  amount: number;
  totalOrderAmount: number;
  discountAmount: number;
  remainingBalanceAfterPayment: number;
  city: CityId;
  cityLabel: string;
  serviceName: string;
  packageName: string;
  scheduledDate: string;
  preferredSlot: string;
  matchedArea: string;
  completionPin: string;
  createdAt: number;
}

export const DEFAULT_PAYMENT_RULES: PaymentRulesConfig = {
  enabled: true,
  minOnlinePaymentThreshold: 0,
  highValueThreshold: 1999,
  advancePercentage: 10,
  loadedFromServer: false,
};

export const DEFAULT_ONLINE_DISCOUNT: OnlineDiscountConfig = {
  enabled: false,
  rules: [],
  loadedFromServer: false,
};

export function generateCompletionPin(): string {
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return String(1000 + (buf[0] % 9000));
  }
  return String(Math.floor(1000 + Math.random() * 9000));
}

export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let local10 = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    local10 = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    local10 = digits.slice(1);
  }
  if (!/^\d{10}$/.test(local10)) {
    return null;
  }
  return `+91${local10}`;
}

export function extractLocal10Digits(raw?: string | null): string {
  if (!raw) return "";
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length > 10) return digits.slice(-10);
  return digits;
}

export async function fetchPaymentConfig(): Promise<PaymentConfigBundle> {
  let paymentRules: PaymentRulesConfig = { ...DEFAULT_PAYMENT_RULES };
  let onlineDiscount: OnlineDiscountConfig = { ...DEFAULT_ONLINE_DISCOUNT };

  const [rulesSnap, discountSnap] = await Promise.allSettled([
    getDoc(doc(db, "app_config", "payment_rules")),
    getDoc(doc(db, "app_config", "online_discount")),
  ]);

  if (rulesSnap.status === "fulfilled" && rulesSnap.value.exists()) {
    const data = rulesSnap.value.data() as Partial<PaymentRulesConfig>;
    paymentRules = {
      enabled: typeof data.enabled === "boolean" ? data.enabled : true,
      minOnlinePaymentThreshold:
        typeof data.minOnlinePaymentThreshold === "number"
          ? data.minOnlinePaymentThreshold
          : DEFAULT_PAYMENT_RULES.minOnlinePaymentThreshold,
      highValueThreshold:
        typeof data.highValueThreshold === "number"
          ? data.highValueThreshold
          : DEFAULT_PAYMENT_RULES.highValueThreshold,
      advancePercentage:
        typeof data.advancePercentage === "number" && data.advancePercentage > 0
          ? data.advancePercentage
          : DEFAULT_PAYMENT_RULES.advancePercentage,
      loadedFromServer: true,
    };
  }

  if (discountSnap.status === "fulfilled" && discountSnap.value.exists()) {
    const data = discountSnap.value.data() as Partial<OnlineDiscountConfig>;
    onlineDiscount = {
      enabled: Boolean(data.enabled),
      rules: Array.isArray(data.rules)
        ? data.rules.filter(
            (r): r is OnlineDiscountRule =>
              Boolean(r) &&
              typeof r.minOrderAmount === "number" &&
              typeof r.discountAmount === "number" &&
              r.discountAmount > 0
          )
        : [],
      loadedFromServer: true,
    };
  }

  return { paymentRules, onlineDiscount };
}

export interface DiscountEvaluation {
  discountAmount: number;
  label: string | null;
  rule: OnlineDiscountRule | null;
}

function serviceMatchesRule(
  applicableServices: string[] | undefined,
  serviceIdentifiers: string[]
): boolean {
  if (!applicableServices || applicableServices.length === 0) return true;
  const normalizedTargets = serviceIdentifiers.map((s) => s.trim().toLowerCase());
  return applicableServices.some((entry) => {
    const needle = String(entry || "").trim().toLowerCase();
    if (!needle || needle === "all" || needle === "*") return true;
    return normalizedTargets.some(
      (target) => target === needle || target.includes(needle) || needle.includes(target)
    );
  });
}

export function evaluateOnlineDiscount(
  orderTotal: number,
  serviceIdentifiers: string[],
  discountConfig: OnlineDiscountConfig
): DiscountEvaluation {
  if (!discountConfig.enabled || discountConfig.rules.length === 0) {
    return { discountAmount: 0, label: null, rule: null };
  }

  const matched = discountConfig.rules.find(
    (rule) =>
      orderTotal >= rule.minOrderAmount &&
      serviceMatchesRule(rule.applicableServices, serviceIdentifiers)
  );

  if (!matched) {
    return { discountAmount: 0, label: null, rule: null };
  }

  const clamped = Math.max(
    0,
    Math.min(Math.round(matched.discountAmount), Math.round(orderTotal))
  );

  return {
    discountAmount: clamped,
    label: matched.label || `Online payment discount (₹${clamped} off)`,
    rule: matched,
  };
}

export interface PaymentOptionsSummary {
  onlineAllowed: boolean;
  advanceAllowed: boolean;
  isVipPriorityEligible: boolean;
  advancePercentage: number;
  advanceAmount: number;
  advanceRemainingBalance: number;
  fullDiscountAmount: number;
  fullDiscountLabel: string | null;
  fullPayableAmount: number;
}

export function computePaymentOptionsSummary(
  baseTotal: number,
  serviceIdentifiers: string[],
  config: PaymentConfigBundle
): PaymentOptionsSummary {
  const safeTotal = Math.max(0, Math.round(baseTotal));
  const { paymentRules, onlineDiscount } = config;

  // Online payment (at least 10% advance) is mandatory for all positive order totals,
  // including amounts below minOnlinePaymentThreshold (e.g. ₹1,997).
  const onlineAllowed = paymentRules.enabled && safeTotal > 0;
  const advanceAllowed = onlineAllowed;
  const isVipPriorityEligible =
    onlineAllowed && safeTotal > paymentRules.highValueThreshold;

  const discountEval = onlineAllowed
    ? evaluateOnlineDiscount(safeTotal, serviceIdentifiers, onlineDiscount)
    : { discountAmount: 0, label: null, rule: null };

  const advancePercentage = Math.max(10, paymentRules.advancePercentage);
  const advanceAmount = advanceAllowed
    ? Math.max(1, Math.round((safeTotal * advancePercentage) / 100))
    : 0;
  const advanceRemainingBalance = advanceAllowed
    ? Math.max(0, safeTotal - advanceAmount)
    : safeTotal;

  return {
    onlineAllowed,
    advanceAllowed,
    isVipPriorityEligible,
    advancePercentage,
    advanceAmount,
    advanceRemainingBalance,
    fullDiscountAmount: discountEval.discountAmount,
    fullDiscountLabel: discountEval.label,
    fullPayableAmount: Math.max(0, safeTotal - discountEval.discountAmount),
  };
}

export async function getFirebaseIdToken(): Promise<string> {
  const auth = getClientAuth();
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Please sign in first to continue with online payment.");
  }
  return user.getIdToken();
}

export async function createFirestoreOrder(
  input: CreateOrderInput
): Promise<CreatedOrderResult> {
  const auth = getClientAuth();
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Please sign in before creating your booking.");
  }

  if (!/^\d{6}$/.test(input.pincode)) {
    throw new Error("Please enter a valid 6-digit PIN code.");
  }

  const normalizedPhone = normalizeIndianPhone(input.customerPhone);
  if (!normalizedPhone || normalizedPhone.length < 10) {
    throw new Error("Please enter a valid 10-digit mobile number.");
  }

  const intTotal = Math.max(0, Math.round(input.totalPrice));
  const completionPin = generateCompletionPin();
  const orderRef = doc(collection(db, "orders"));
  const orderId = orderRef.id;

  let scheduledTimestamp: Timestamp | null = null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(input.scheduledDate)) {
    const parsed = new Date(`${input.scheduledDate}T00:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      scheduledTimestamp = Timestamp.fromDate(parsed);
    }
  }

  const orderDoc = {
    orderId,
    customerId: user.uid,
    customerName: input.customerName.trim(),
    customerPhone: normalizedPhone,
    customerAddress: input.customerAddress.trim(),
    city: input.city,
    pincode: input.pincode,
    postalCode: input.pincode,
    services: input.services.map((s) => ({
      name: s.name,
      price: Math.round(s.price),
      quantity: Math.round(s.quantity),
    })),
    serviceType: input.services.map((s) => s.name).join(", "),
    totalPrice: intTotal,
    servicePrice: intTotal,
    status: "pending",
    notes: input.notes.trim(),
    preferredSlot: input.preferredSlot.trim(),
    scheduledDate: scheduledTimestamp,
    statusHistory: [
      {
        status: "pending",
        timestamp: Timestamp.now(),
        updatedBy: "customer",
      },
    ],
    paymentStatus: "pending",
    paymentType: input.paymentType,
    remainingBalance: intTotal,
    completionPin,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    assignedWorkerId: null,
    assignedWorkerName: null,
    cancellationReason: null,
    paymentId: null,
    paymentMethod: null,
    paymentAmount: null,
    paymentTimestamp: null,
    merchantTransactionId: null,
    paymentGateway: null,
    paymentGatewayOrderId: null,
  };

  await setDoc(orderRef, orderDoc);

  return {
    orderId,
    customerId: user.uid,
    completionPin,
    totalPrice: intTotal,
    city: input.city,
    status: "pending",
    paymentType: input.paymentType,
  };
}

function buildApiErrorMessage(
  status: number,
  data: { error?: string; message?: string },
  fallback: string
): string {
  if (data?.error) return data.error;
  if (data?.message) return data.message;
  if (status === 401) {
    return "Your sign-in session expired. Please sign in again and retry.";
  }
  if (status === 403) {
    return "This order belongs to a different account. Please sign in with the account used to place the booking.";
  }
  return fallback;
}

export async function initiatePhonePePayment(params: {
  orderId: string;
  paymentChoice: PaymentChoice;
  redirectUrl: string;
}): Promise<InitiatePaymentResponse> {
  const token = await getFirebaseIdToken();

  const response = await fetch(
    `${CLOUD_FUNCTIONS_BASE_URL}/initiatePhonePePayment`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        orderId: params.orderId,
        paymentChoice: params.paymentChoice,
        platform: "web",
        redirectUrl: params.redirectUrl,
      }),
    }
  );

  const data = (await response.json().catch(() => ({}))) as InitiatePaymentResponse;

  if (!response.ok) {
    throw new Error(
      buildApiErrorMessage(
        response.status,
        data,
        "Could not start PhonePe payment. Please try again."
      )
    );
  }

  if (!data.redirectUrl) {
    throw new Error(
      "PhonePe web checkout is not enabled on the server yet (missing redirectUrl). Your booking was created — please pay after service or try again shortly."
    );
  }

  return data;
}

export async function verifyPhonePePayment(params: {
  orderId: string;
  merchantTransactionId: string;
}): Promise<VerifyPaymentResponse> {
  const token = await getFirebaseIdToken();

  const response = await fetch(
    `${CLOUD_FUNCTIONS_BASE_URL}/verifyPhonePePayment`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        orderId: params.orderId,
        merchantTransactionId: params.merchantTransactionId,
      }),
    }
  );

  const data = (await response.json().catch(() => ({}))) as VerifyPaymentResponse;

  if (!response.ok) {
    throw new Error(
      buildApiErrorMessage(
        response.status,
        data,
        "Unable to verify payment status right now."
      )
    );
  }

  return data;
}

export async function recordPhonePePaymentFailure(params: {
  orderId: string;
  merchantTransactionId: string;
  errorMessage: string;
}): Promise<void> {
  const token = await getFirebaseIdToken();

  const response = await fetch(
    `${CLOUD_FUNCTIONS_BASE_URL}/recordPhonePePaymentFailure`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        orderId: params.orderId,
        merchantTransactionId: params.merchantTransactionId,
        errorMessage: params.errorMessage,
      }),
    }
  );

  if (!response.ok) {
    const data = (await response.json().catch(() => ({}))) as {
      error?: string;
      message?: string;
    };
    throw new Error(
      buildApiErrorMessage(
        response.status,
        data,
        "Could not record payment failure."
      )
    );
  }
}

export function buildPaymentCallbackUrl(params: {
  orderId: string;
  merchantTransactionId?: string;
  city?: CityId;
}): string {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://xerodirt.com";
  const url = new URL("/payment-callback/", origin);
  url.searchParams.set("orderId", params.orderId);
  if (params.merchantTransactionId) {
    url.searchParams.set("txnId", params.merchantTransactionId);
  }
  if (params.city) {
    url.searchParams.set("city", params.city);
  }
  return url.toString();
}

export function savePendingPayment(session: PendingPaymentSession): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(PENDING_PAYMENT_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export function loadPendingPayment(): PendingPaymentSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(PENDING_PAYMENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingPaymentSession;
    if (!parsed?.orderId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearPendingPayment(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(PENDING_PAYMENT_STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
}
