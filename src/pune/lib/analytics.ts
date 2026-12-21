/**
 * Modular Analytics & Conversion Tracking Layer for XeroDirt
 *
 * Prepared integration points:
 * - Meta Pixel (window.fbq)
 * - Meta Conversions API (server endpoint hook)
 * - Google Analytics 4 (window.gtag)
 * - Google Ads Conversion Tracking (window.gtag)
 *
 * IMPORTANT:
 * `purchase` MUST ONLY be called after the payment backend confirms
 * a successful transaction — never on button click.
 */

export type AnalyticsEventName =
  | "page_view"
  | "view_service"
  | "select_service"
  | "select_package"
  | "check_serviceability"
  | "select_date"
  | "select_time_slot"
  | "initiate_checkout"
  | "add_payment_info"
  | "purchase";

export interface AnalyticsPayload {
  city?: string;
  serviceId?: string;
  serviceName?: string;
  packageId?: string;
  packageName?: string;
  value?: number;
  currency?: string;
  localityOrPincode?: string;
  serviceable?: boolean;
  date?: string;
  timeSlot?: string;
  transactionId?: string;
  paymentMode?: string;
  paymentType?: string;
  isSimulated?: boolean;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

// Note: `page_view` is intentionally omitted — Meta Pixel's base snippet in
// `src/app/(main)/layout.js` and `src/pune/components/LandingShell.tsx` already
// fires `fbq('track', 'PageView')` once per document load.
const META_EVENT_MAP: Partial<Record<AnalyticsEventName, string>> = {
  view_service: "ViewContent",
  select_service: "CustomizeProduct",
  select_package: "AddToCart",
  check_serviceability: "Search",
  select_date: "CustomizeProduct",
  select_time_slot: "CustomizeProduct",
  initiate_checkout: "InitiateCheckout",
  add_payment_info: "AddPaymentInfo",
  purchase: "Purchase",
};

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;

  const enrichedPayload = {
    currency: "INR",
    ...payload,
    timestamp: new Date().toISOString(),
  };

  // 1. Google Analytics 4 & Google Ads (gtag)
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, enrichedPayload);
  }

  // 2. Meta Pixel (fbq)
  if (typeof window.fbq === "function") {
    const metaEvent = META_EVENT_MAP[eventName];
    if (metaEvent) {
      window.fbq("track", metaEvent, enrichedPayload);
    }
  }

  // 3. Push to dataLayer for GTM / Meta CAPI server forwarding
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...enrichedPayload,
  });

  // Development visibility without cluttering production
  if (process.env.NODE_ENV === "development") {
    console.info(`[XeroDirt Analytics] ${eventName}`, enrichedPayload);
  }
}
