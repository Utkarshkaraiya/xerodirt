import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { CITIES } from "@/pune/config/cities";
import { CityId, ServiceId } from "@/pune/types/booking";
import { getBundleBasePrice } from "@/lib/bundlePricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_BOOKING_API_URL =
  "https://us-central1-xerodirt-472ee.cloudfunctions.net/createWhatsAppBooking";
const UPSTREAM_TIMEOUT_MS = 15000;

interface BookingRequestBody {
  city?: string;
  serviceId?: string;
  packageId?: string;
  addonIds?: string[];
  quantity?: number;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  customerAddress?: string;
  locality?: string;
  pincode?: string;
  scheduledDate?: string;
  preferredSlot?: string;
  notes?: string;
  externalBookingId?: string;
}

interface UpstreamBookingResponse {
  success?: boolean;
  orderId?: string;
  customerId?: string;
  isNewAccount?: boolean;
  completionPin?: string;
  status?: string;
  city?: string;
  totalPrice?: number;
  source?: string;
  error?: string;
  message?: string;
}

function getAuthHeaders(): Record<string, string> | null {
  const apiKey = process.env.XERODIRT_BOOKING_API_KEY?.trim();
  if (apiKey) {
    return { "x-api-key": apiKey };
  }

  const bearerToken = process.env.XERODIRT_BOOKING_BEARER_TOKEN?.trim();
  if (bearerToken) {
    return { Authorization: `Bearer ${bearerToken}` };
  }

  return null;
}

function normalizePhone(raw: string): string | null {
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

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  const authHeaders = getAuthHeaders();
  if (!authHeaders) {
    return NextResponse.json(
      {
        error:
          "Online booking is temporarily unavailable (booking API credentials are not configured on the server).",
      },
      { status: 503 }
    );
  }

  let body: BookingRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const cityKey = String(body.city || "").trim().toLowerCase() as CityId;
  const cityConfig = CITIES[cityKey];
  if (!cityConfig) {
    return NextResponse.json(
      { error: "Please select a valid city (Pune or Bangalore)." },
      { status: 400 }
    );
  }

  const serviceId = String(body.serviceId || "").trim() as ServiceId;
  const serviceConfig = cityConfig.services.find((s) => s.id === serviceId);
  if (!serviceConfig) {
    return NextResponse.json(
      { error: "Please select a valid cleaning service." },
      { status: 400 }
    );
  }

  const packageId = String(body.packageId || "").trim();
  const packageConfig = serviceConfig.packages.find((p) => p.id === packageId);
  if (!packageConfig) {
    return NextResponse.json(
      { error: "Please select a valid service package." },
      { status: 400 }
    );
  }

  const maxAllowedQty = packageConfig.maxQuantity || 20;
  const rawQty = body.quantity === undefined ? 1 : Number(body.quantity);
  if (!Number.isInteger(rawQty) || rawQty < 1 || rawQty > maxAllowedQty) {
    return NextResponse.json(
      { error: `Quantity must be a whole number between 1 and ${maxAllowedQty}.` },
      { status: 400 }
    );
  }

  const customerName = String(body.customerName || "").trim();
  if (customerName.length < 2 || customerName.length > 120) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  const customerPhone = normalizePhone(String(body.customerPhone || ""));
  if (!customerPhone) {
    return NextResponse.json(
      { error: "Please enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }

  const customerEmail = String(body.customerEmail || "").trim();
  if (customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
    return NextResponse.json(
      { error: "Please enter a valid email address or leave it blank." },
      { status: 400 }
    );
  }

  const rawAddress = String(body.customerAddress || "").trim();
  if (rawAddress.length < 5 || rawAddress.length > 500) {
    return NextResponse.json(
      { error: "Please enter your complete flat / society / street address." },
      { status: 400 }
    );
  }

  const locality = String(body.locality || "").trim().slice(0, 120);
  const pincode = String(body.pincode || "").trim();
  if (pincode && !/^\d{6}$/.test(pincode)) {
    return NextResponse.json(
      { error: "Please enter a valid 6-digit PIN code." },
      { status: 400 }
    );
  }

  const scheduledDate = String(body.scheduledDate || "").trim();
  if (!isValidIsoDate(scheduledDate)) {
    return NextResponse.json(
      { error: "Please select a valid booking date." },
      { status: 400 }
    );
  }

  const preferredSlot = String(body.preferredSlot || "").trim();
  if (!preferredSlot || preferredSlot.length > 100) {
    return NextResponse.json(
      { error: "Please select a preferred time slot." },
      { status: 400 }
    );
  }

  const userNotes = String(body.notes || "").trim().slice(0, 500);
  const notesParts: string[] = [];
  if (userNotes) notesParts.push(userNotes);
  if (customerEmail) notesParts.push(`Invoice email: ${customerEmail}`);
  notesParts.push(`Booked via website (${cityConfig.name} landing page)`);

  let customerAddress = rawAddress;
  if (locality && !rawAddress.toLowerCase().includes(locality.toLowerCase())) {
    customerAddress = `${rawAddress}, ${locality}`;
  }
  if (pincode && !customerAddress.includes(pincode)) {
    customerAddress = `${customerAddress} - ${pincode}`;
  }

  const rawAddonIds = Array.isArray(body.addonIds) ? body.addonIds : [];
  const availableAddons = packageConfig.addons || [];
  const selectedAddons = Array.from(new Set(rawAddonIds.map((id) => String(id || "").trim())))
    .map((id) => availableAddons.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);

  const baseSubtotal = getBundleBasePrice(
    packageConfig.price,
    packageConfig.bundlePricing,
    rawQty
  );
  const hasBundlePrice = baseSubtotal !== packageConfig.price * rawQty;
  const unitLabel =
    rawQty === 1
      ? packageConfig.quantityUnitLabel?.singular || "unit"
      : packageConfig.quantityUnitLabel?.plural || "units";

  const totalPrice = baseSubtotal + addonsTotal * rawQty;
  const externalBookingIdRaw = String(body.externalBookingId || "").trim();
  const externalBookingId = /^[A-Za-z0-9_-]{8,100}$/.test(externalBookingIdRaw)
    ? externalBookingIdRaw
    : `web_${randomUUID()}`;

  const upstreamPayload: Record<string, unknown> = {
    customerName,
    customerPhone,
    customerAddress,
    city: cityKey,
    services: [
      hasBundlePrice
        ? {
            name: `${packageConfig.name} (${rawQty} ${unitLabel})`,
            price: baseSubtotal,
            quantity: 1,
          }
        : {
            name: packageConfig.name,
            price: packageConfig.price,
            quantity: rawQty,
          },
      ...selectedAddons.map((addon) => ({
        name: `${addon.name} (Add-on)`,
        price: addon.price,
        quantity: rawQty,
      })),
    ],
    totalPrice,
    scheduledDate,
    preferredSlot,
    notes: notesParts.join(" | "),
    paymentType: "pay_after_service",
    paymentStatus: "pending",
    externalBookingId,
  };

  if (pincode) {
    upstreamPayload.pincode = pincode;
  }

  const apiUrl =
    process.env.XERODIRT_BOOKING_API_URL?.trim() || DEFAULT_BOOKING_API_URL;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstreamResponse = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders,
      },
      body: JSON.stringify(upstreamPayload),
      cache: "no-store",
      signal: controller.signal,
    });

    const rawText = await upstreamResponse.text();
    let data: UpstreamBookingResponse = {};
    if (rawText) {
      try {
        data = JSON.parse(rawText) as UpstreamBookingResponse;
      } catch {
        data = {};
      }
    }

    if (!upstreamResponse.ok || data.success === false) {
      console.error("[bookings API] Upstream error", {
        status: upstreamResponse.status,
        city: cityKey,
        externalBookingId,
        message: data.error || data.message || rawText.slice(0, 300),
      });

      const statusCode =
        upstreamResponse.status >= 400 && upstreamResponse.status < 500
          ? upstreamResponse.status === 401 || upstreamResponse.status === 403
            ? 502
            : upstreamResponse.status
          : 502;

      return NextResponse.json(
        {
          error:
            data.error ||
            data.message ||
            "We could not confirm your booking right now. Please try again shortly.",
        },
        { status: statusCode }
      );
    }

    return NextResponse.json(
      {
        success: true,
        orderId: data.orderId,
        customerId: data.customerId,
        isNewAccount: Boolean(data.isNewAccount),
        completionPin: data.completionPin,
        status: data.status || "pending",
        city: data.city || cityKey,
        totalPrice:
          typeof data.totalPrice === "number" ? data.totalPrice : totalPrice,
        source: data.source || "whatsapp",
      },
      { status: 201 }
    );
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === "AbortError";
    console.error("[bookings API] Request failed", {
      city: cityKey,
      externalBookingId,
      timeout: isTimeout,
      error: error instanceof Error ? error.message : String(error),
    });

    return NextResponse.json(
      {
        error: isTimeout
          ? "The booking request timed out. Please try again — your booking will not be duplicated."
          : "Unable to reach the booking service right now. Please check your connection and try again.",
      },
      { status: isTimeout ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
