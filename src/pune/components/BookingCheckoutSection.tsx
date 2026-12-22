"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import {
  Check,
  X,
  Calendar,
  Clock,
  ShieldCheck,
  Wallet,
  KeyRound,
  Copy,
  Loader2,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  CreditCard,
  Crown,
  Tag,
  Lock,
  Minus,
  Plus,
} from "lucide-react";
import {
  CityConfig,
  PackageAddon,
  ServiceId,
  ServicePackage,
} from "@/pune/types/booking";
import { getBundleSavings, getBundleTip } from "@/lib/bundlePricing";
import { trackEvent } from "@/pune/lib/analytics";
import { getClientAuth } from "@/pune/lib/firebase";
import FirebaseAuthCard from "@/pune/components/FirebaseAuthCard";
import {
  CreatedOrderResult,
  DEFAULT_ONLINE_DISCOUNT,
  DEFAULT_PAYMENT_RULES,
  PaymentConfigBundle,
  SelectedPaymentMode,
  buildPaymentCallbackUrl,
  computePaymentOptionsSummary,
  createFirestoreOrder,
  extractLocal10Digits,
  fetchPaymentConfig,
  initiatePhonePePayment,
  savePendingPayment,
} from "@/pune/lib/payments";

interface BookingCheckoutSectionProps {
  city: CityConfig;
  selectedServiceId: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
}

const TIME_SLOTS = [
  "09:00 AM – 11:00 AM",
  "11:30 AM – 01:30 PM",
  "02:30 PM – 04:30 PM",
  "05:00 PM – 07:00 PM",
];

interface BookingConfirmation {
  orderId: string;
  customerId?: string;
  isNewAccount?: boolean;
  completionPin?: string;
  status: string;
  city: string;
  totalPrice: number;
  source?: string;
}

function createExternalBookingId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `web_${crypto.randomUUID()}`;
  }
  return `web_${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getUpcomingDates(days = 7): { iso: string; label: string; day: string }[] {
  const result: { iso: string; label: string; day: string }[] = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = getLocalIsoDate(d);
    const day =
      i === 0
        ? "Today"
        : i === 1
          ? "Tomorrow"
          : d.toLocaleDateString("en-IN", { weekday: "short" });
    const label = d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
    result.push({ iso, label, day });
  }
  return result;
}

export default function BookingCheckoutSection({
  city,
  selectedServiceId,
  onServiceChange,
}: BookingCheckoutSectionProps) {
  const [upcomingDates, setUpcomingDates] = useState<
    { iso: string; label: string; day: string }[]
  >([]);

  const currentService =
    city.services.find((s) => s.id === selectedServiceId) || city.services[0];

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    currentService.packages[0].id
  );
  const [selectedFurnishing, setSelectedFurnishing] = useState<
    "unfurnished" | "furnished"
  >("unfurnished");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [selectedQuantity, setSelectedQuantity] = useState<number>(1);

  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const dates = getUpcomingDates(7);
      setUpcomingDates(dates);
      setSelectedDate(dates[1]?.iso || dates[0]?.iso || "");
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [pincode, setPincode] = useState("");
  const [notes, setNotes] = useState("");

  const [formError, setFormError] = useState<string | null>(null);

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [paymentConfig, setPaymentConfig] = useState<PaymentConfigBundle>({
    paymentRules: DEFAULT_PAYMENT_RULES,
    onlineDiscount: DEFAULT_ONLINE_DISCOUNT,
  });
  const [paymentConfigLoading, setPaymentConfigLoading] = useState(true);
  const [selectedPaymentMode, setSelectedPaymentMode] =
    useState<SelectedPaymentMode>("full");
  const [processingLabel, setProcessingLabel] = useState<string>(
    "Confirming Booking..."
  );
  const [processingMode, setProcessingMode] = useState<
    "online" | "pay_after_service" | null
  >(null);

  const [checkoutStage, setCheckoutStage] = useState<
    "configure" | "processing" | "confirmed"
  >("configure");
  const [bookingResult, setBookingResult] =
    useState<BookingConfirmation | null>(null);
  const [copiedPin, setCopiedPin] = useState(false);

  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const idempotencyRef = useRef<{ fingerprint: string; id: string } | null>(
    null
  );
  const pendingOrderRef = useRef<{
    fingerprint: string;
    order: CreatedOrderResult;
  } | null>(null);
  const bookPayClickTrackedRef = useRef(false);
  const submitModeOverrideRef = useRef<SelectedPaymentMode | null>(null);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    try {
      const auth = getClientAuth();
      unsubscribe = onAuthStateChanged(auth, (user) => {
        setAuthUser(user);
        setAuthLoading(false);
        if (user) {
          if (user.phoneNumber) {
            const digits = extractLocal10Digits(user.phoneNumber);
            if (digits) {
              setCustomerPhone((prev) => prev || digits);
            }
          }
          if (user.displayName) {
            setCustomerName((prev) => prev || user.displayName || "");
          }
          if (user.email) {
            setCustomerEmail((prev) => prev || user.email || "");
          }
        }
      });
    } catch {
      setAuthLoading(false);
    }
    return () => {
      unsubscribe?.();
    };
  }, []);

  // Load dynamic payment rules and online discount config from Firestore
  useEffect(() => {
    let active = true;
    fetchPaymentConfig()
      .then((config) => {
        if (active) setPaymentConfig(config);
      })
      .catch(() => {
        // Fallback defaults already set
      })
      .finally(() => {
        if (active) setPaymentConfigLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Check whether the current service has furnished / unfurnished variants
  const hasFurnishingFilter = currentService.packages.some((p) => p.furnishing);
  const visiblePackages = hasFurnishingFilter
    ? currentService.packages.filter((p) => p.furnishing === selectedFurnishing)
    : currentService.packages;

  // Derive active package cleanly without setState in useEffect
  const selectedPackage: ServicePackage =
    visiblePackages.find((p) => p.id === selectedPackageId) ||
    currentService.packages.find((p) => p.id === selectedPackageId) ||
    visiblePackages.find((p) => p.popular) ||
    visiblePackages[0] ||
    currentService.packages[0];

  const hasQuantitySelector = Boolean(selectedPackage.bundlePricing);
  const maxQuantity = selectedPackage.maxQuantity || 10;
  const effectiveQuantity = hasQuantitySelector
    ? Math.min(Math.max(1, selectedQuantity), maxQuantity)
    : 1;
  const unitLabel =
    effectiveQuantity === 1
      ? selectedPackage.quantityUnitLabel?.singular || "unit"
      : selectedPackage.quantityUnitLabel?.plural || "units";

  const bundlePricingSummary = getBundleSavings(
    selectedPackage.price,
    selectedPackage.bundlePricing,
    effectiveQuantity
  );
  const packageSubtotal = bundlePricingSummary.bundleTotal;
  const bundleSavings = bundlePricingSummary.savings;

  const availableAddons: PackageAddon[] = selectedPackage.addons || [];
  const selectedAddons: PackageAddon[] = availableAddons.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );
  const addonsUnitTotal = selectedAddons.reduce(
    (sum, addon) => sum + addon.price,
    0
  );
  const addonsTotal = addonsUnitTotal * effectiveQuantity;

  const additionalCharges = 0;
  const baseTotal = Math.max(
    0,
    packageSubtotal + addonsTotal + additionalCharges
  );

  const paymentOptions = useMemo(
    () =>
      computePaymentOptionsSummary(
        baseTotal,
        [
          currentService.id,
          currentService.name,
          selectedPackage.id,
          selectedPackage.name,
        ],
        paymentConfig
      ),
    [
      baseTotal,
      currentService.id,
      currentService.name,
      selectedPackage.id,
      selectedPackage.name,
      paymentConfig,
    ]
  );

  // Derive valid effective payment mode from rules + user choice
  const effectivePaymentMode: SelectedPaymentMode = useMemo(() => {
    if (!paymentOptions.onlineAllowed) return "pay_after_service";
    if (selectedPaymentMode === "pay_after_service") {
      return paymentOptions.advanceAllowed ? "advance" : "full";
    }
    if (selectedPaymentMode === "advance" && !paymentOptions.advanceAllowed) {
      return "full";
    }
    return selectedPaymentMode;
  }, [paymentOptions.onlineAllowed, paymentOptions.advanceAllowed, selectedPaymentMode]);

  const appliedDiscount =
    effectivePaymentMode === "full" ? paymentOptions.fullDiscountAmount : 0;
  const finalPayable =
    effectivePaymentMode === "full"
      ? paymentOptions.fullPayableAmount
      : baseTotal;
  const dueNowAmount =
    effectivePaymentMode === "full"
      ? paymentOptions.fullPayableAmount
      : effectivePaymentMode === "advance"
        ? paymentOptions.advanceAmount
        : 0;
  const remainingAfterCheckout =
    effectivePaymentMode === "full"
      ? 0
      : effectivePaymentMode === "advance"
        ? paymentOptions.advanceRemainingBalance
        : baseTotal;
  const requiresAuthForSubmit = true;

  const handleSelectService = (svcId: ServiceId) => {
    onServiceChange(svcId);
    setCheckoutStage("configure");
    setSelectedAddonIds([]);
    setSelectedQuantity(1);
    const svc = city.services.find((s) => s.id === svcId);
    const defaultPkg =
      svc?.packages.find((p) => p.popular) || svc?.packages[0];
    if (defaultPkg) {
      setSelectedPackageId(defaultPkg.id);
      if (defaultPkg.furnishing) {
        setSelectedFurnishing(defaultPkg.furnishing);
      }
    }
    trackEvent("select_service", {
      city: city.name,
      serviceId: svcId,
      serviceName: svc?.name,
    });
  };

  const handleSelectFurnishing = (mode: "unfurnished" | "furnished") => {
    setSelectedFurnishing(mode);
    const matchingBhk = selectedPackage.bhk
      ? currentService.packages.find(
          (p) => p.furnishing === mode && p.bhk === selectedPackage.bhk
        )
      : undefined;
    const fallback = currentService.packages.find((p) => p.furnishing === mode);
    const nextPkg = matchingBhk || fallback;
    if (nextPkg) {
      setSelectedPackageId(nextPkg.id);
      const validIds = new Set((nextPkg.addons || []).map((a) => a.id));
      setSelectedAddonIds((prev) => prev.filter((id) => validIds.has(id)));
    }
  };

  const handleSelectPackage = (pkg: ServicePackage) => {
    setSelectedPackageId(pkg.id);
    setSelectedQuantity(1);
    if (pkg.furnishing) {
      setSelectedFurnishing(pkg.furnishing);
    }
    const validIds = new Set((pkg.addons || []).map((a) => a.id));
    setSelectedAddonIds((prev) => prev.filter((id) => validIds.has(id)));
    trackEvent("select_package", {
      city: city.name,
      serviceId: currentService.id,
      serviceName: currentService.name,
      packageId: pkg.id,
      packageName: pkg.name,
      value: pkg.price,
    });
  };

  const handleToggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleDateSelect = (iso: string) => {
    setSelectedDate(iso);
    trackEvent("select_date", {
      city: city.name,
      date: iso,
    });
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
    trackEvent("select_time_slot", {
      city: city.name,
      timeSlot: slot,
    });
  };

  const trackBookPayClick = (modeOverride?: SelectedPaymentMode) => {
    const mode = modeOverride || effectivePaymentMode;
    const payload = {
      city: city.name,
      serviceId: currentService.id,
      serviceName: currentService.name,
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      value: mode === "pay_after_service" ? baseTotal : dueNowAmount || baseTotal,
      paymentMode: mode,
    };
    trackEvent("initiate_checkout", payload);
    trackEvent("add_payment_info", payload);
  };

  const handleBookPayClick = () => {
    submitModeOverrideRef.current = null;
    bookPayClickTrackedRef.current = true;
    trackBookPayClick();
    // Reset on next macrotask in case native HTML5 validation blocks onSubmit
    window.setTimeout(() => {
      bookPayClickTrackedRef.current = false;
    }, 0);
  };

  const handlePayAfterServiceClick = () => {
    submitModeOverrideRef.current = "pay_after_service";
    bookPayClickTrackedRef.current = true;
    trackBookPayClick("pay_after_service");
    // Reset on next macrotask in case native HTML5 validation blocks onSubmit
    window.setTimeout(() => {
      submitModeOverrideRef.current = null;
      bookPayClickTrackedRef.current = false;
    }, 0);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const submitPaymentMode: SelectedPaymentMode =
      submitModeOverrideRef.current || effectivePaymentMode;
    submitModeOverrideRef.current = null;
    if (!bookPayClickTrackedRef.current) {
      trackBookPayClick(submitPaymentMode);
    }
    bookPayClickTrackedRef.current = false;
    setFormError(null);

    if (!customerName.trim() || customerName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    const rawDigits = customerPhone.replace(/\D/g, "");
    const cleanPhone =
      rawDigits.length === 12 && rawDigits.startsWith("91")
        ? rawDigits.slice(2)
        : rawDigits.length === 11 && rawDigits.startsWith("0")
          ? rawDigits.slice(1)
          : rawDigits;
    if (cleanPhone.length !== 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (
      customerEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())
    ) {
      setFormError("Please enter a valid email address or leave it blank.");
      return;
    }
    if (!addressLine.trim() || addressLine.trim().length < 5) {
      setFormError("Please enter your flat / society / street address.");
      return;
    }
    const cleanPincode = pincode.trim();
    if (cleanPincode && !/^\d{6}$/.test(cleanPincode)) {
      setFormError("Please enter a valid 6-digit PIN code.");
      return;
    }
    if (!selectedDate) {
      setFormError("Please select a preferred booking date.");
      return;
    }

    const useFirestoreFlow =
      submitPaymentMode !== "pay_after_service" || Boolean(authUser);

    if (useFirestoreFlow && !/^\d{6}$/.test(cleanPincode)) {
      setFormError("Please enter a 6-digit PIN code to complete your booking.");
      return;
    }

    if (requiresAuthForSubmit && !authUser) {
      setFormError(
        "Please sign in with Phone OTP or Google in step 4 (Your Contact & Address Details) to complete your booking."
      );
      return;
    }

    const activeAddonIds = selectedAddons.map((a) => a.id).sort();
    const hasBundlePrice =
      packageSubtotal !== selectedPackage.price * effectiveQuantity;
    const orderServiceItems = [
      hasBundlePrice
        ? {
            name: `${selectedPackage.name} (${effectiveQuantity} ${unitLabel})`,
            price: packageSubtotal,
            quantity: 1,
          }
        : {
            name: selectedPackage.name,
            price: selectedPackage.price,
            quantity: effectiveQuantity,
          },
      ...selectedAddons.map((addon) => ({
        name: `${addon.name} (Add-on)`,
        price: addon.price,
        quantity: effectiveQuantity,
      })),
    ];

    const fingerprint = [
      city.id,
      currentService.id,
      selectedPackage.id,
      `qty:${effectiveQuantity}`,
      activeAddonIds.join(","),
      selectedDate,
      selectedSlot,
      cleanPhone,
      addressLine.trim().toLowerCase(),
      cleanPincode,
      submitPaymentMode,
      authUser?.uid || "guest",
    ].join("|");

    // === ONLINE PAYMENT FLOW (PhonePe via Firestore order + Cloud Function) ===
    if (submitPaymentMode !== "pay_after_service") {
      setProcessingMode("online");
      setCheckoutStage("processing");
      setProcessingLabel("Creating your booking...");

      try {
        let fullAddress = addressLine.trim();
        if (cleanPincode && !fullAddress.includes(cleanPincode)) {
          fullAddress = `${fullAddress} - ${cleanPincode}`;
        }

        const noteParts: string[] = [];
        if (notes.trim()) noteParts.push(notes.trim());
        if (customerEmail.trim()) {
          noteParts.push(`Invoice email: ${customerEmail.trim()}`);
        }
        noteParts.push(`Booked via website (${city.name} landing page)`);

        let createdOrder: CreatedOrderResult;
        if (
          pendingOrderRef.current &&
          pendingOrderRef.current.fingerprint === fingerprint
        ) {
          createdOrder = pendingOrderRef.current.order;
        } else {
          createdOrder = await createFirestoreOrder({
            city: city.id,
            customerName: customerName.trim(),
            customerPhone: cleanPhone,
            customerAddress: fullAddress,
            pincode: cleanPincode,
            services: orderServiceItems,
            totalPrice: baseTotal,
            notes: noteParts.join(" | "),
            preferredSlot: selectedSlot,
            scheduledDate: selectedDate,
            paymentType:
              submitPaymentMode === "full"
                ? "full_online"
                : "partial_advance",
          });
          pendingOrderRef.current = { fingerprint, order: createdOrder };
        }

        setProcessingLabel("Redirecting to PhonePe...");

        const redirectUrl = buildPaymentCallbackUrl({
          orderId: createdOrder.orderId,
          city: city.id,
        });

        const initRes = await initiatePhonePePayment({
          orderId: createdOrder.orderId,
          paymentChoice: submitPaymentMode,
          redirectUrl,
        });

        const merchantTransactionId = initRes.merchantTransactionId || "";
        const amountToCharge =
          typeof initRes.amount === "number" ? initRes.amount : dueNowAmount;

        savePendingPayment({
          orderId: createdOrder.orderId,
          merchantTransactionId,
          paymentChoice: submitPaymentMode,
          amount: amountToCharge,
          totalOrderAmount: baseTotal,
          discountAmount: appliedDiscount,
          remainingBalanceAfterPayment:
            submitPaymentMode === "full"
              ? 0
              : Math.max(0, baseTotal - amountToCharge),
          city: city.id,
          cityLabel: city.name,
          serviceName: currentService.name,
          packageName: [
            effectiveQuantity > 1
              ? `${selectedPackage.name} (${effectiveQuantity} ${unitLabel})`
              : selectedPackage.name,
            selectedAddons.length > 0
              ? `+ ${selectedAddons.map((a) => a.name).join(", ")}`
              : "",
          ]
            .filter(Boolean)
            .join(" "),
          scheduledDate: selectedDate,
          preferredSlot: selectedSlot,
          matchedArea: "",
          completionPin: createdOrder.completionPin,
          createdAt: Date.now(),
        });

        window.location.href = initRes.redirectUrl!;
      } catch (err) {
        setProcessingMode(null);
        setCheckoutStage("configure");
        const message =
          err instanceof Error
            ? err.message
            : "We couldn't start your online payment. Please try again.";
        setFormError(message);
      }
      return;
    }

    // === PAY AFTER SERVICE (Signed-in -> Firestore order, Guest -> /api/bookings) ===
    setProcessingMode("pay_after_service");
    setCheckoutStage("processing");
    setProcessingLabel("Confirming Booking...");

    if (authUser) {
      try {
        let fullAddress = addressLine.trim();
        if (cleanPincode && !fullAddress.includes(cleanPincode)) {
          fullAddress = `${fullAddress} - ${cleanPincode}`;
        }

        const noteParts: string[] = [];
        if (notes.trim()) noteParts.push(notes.trim());
        if (customerEmail.trim()) {
          noteParts.push(`Invoice email: ${customerEmail.trim()}`);
        }
        noteParts.push(`Booked via website (${city.name} landing page)`);

        const createdOrder = await createFirestoreOrder({
          city: city.id,
          customerName: customerName.trim(),
          customerPhone: cleanPhone,
          customerAddress: fullAddress,
          pincode: cleanPincode,
          services: orderServiceItems,
          totalPrice: baseTotal,
          notes: noteParts.join(" | "),
          preferredSlot: selectedSlot,
          scheduledDate: selectedDate,
          paymentType: "pay_after_service",
        });

        const confirmed: BookingConfirmation = {
          orderId: createdOrder.orderId,
          customerId: createdOrder.customerId,
          isNewAccount: false,
          completionPin: createdOrder.completionPin,
          status: createdOrder.status,
          city: createdOrder.city,
          totalPrice: createdOrder.totalPrice,
          source: "website-firestore",
        };

        setBookingResult(confirmed);
        setCopiedPin(false);
        pendingOrderRef.current = null;
        setProcessingMode(null);
        setCheckoutStage("confirmed");

        trackEvent("purchase", {
          city: city.name,
          serviceId: currentService.id,
          serviceName: currentService.name,
          packageId: selectedPackage.id,
          packageName: selectedPackage.name,
          value: confirmed.totalPrice,
          transactionId: confirmed.orderId,
          isSimulated: false,
        });
      } catch (err) {
        setProcessingMode(null);
        setCheckoutStage("configure");
        setFormError(
          err instanceof Error
            ? err.message
            : "We couldn't confirm your booking right now. Please try again."
        );
      }
      return;
    }

    if (
      !idempotencyRef.current ||
      idempotencyRef.current.fingerprint !== fingerprint
    ) {
      idempotencyRef.current = {
        fingerprint,
        id: createExternalBookingId(),
      };
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city: city.id,
          serviceId: currentService.id,
          packageId: selectedPackage.id,
          addonIds: activeAddonIds,
          quantity: effectiveQuantity,
          customerName: customerName.trim(),
          customerPhone: cleanPhone,
          customerEmail: customerEmail.trim() || undefined,
          customerAddress: addressLine.trim(),
          pincode: cleanPincode || undefined,
          scheduledDate: selectedDate,
          preferredSlot: selectedSlot,
          notes: notes.trim() || undefined,
          externalBookingId: idempotencyRef.current.id,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.success) {
        setProcessingMode(null);
        setCheckoutStage("configure");
        setFormError(
          data?.error ||
            "We couldn't confirm your booking right now. Please try again."
        );
        return;
      }

      const confirmed: BookingConfirmation = {
        orderId: data.orderId || idempotencyRef.current.id,
        customerId: data.customerId,
        isNewAccount: Boolean(data.isNewAccount),
        completionPin: data.completionPin,
        status: data.status || "pending",
        city: data.city || city.id,
        totalPrice:
          typeof data.totalPrice === "number" ? data.totalPrice : baseTotal,
        source: data.source,
      };

      setBookingResult(confirmed);
      setCopiedPin(false);
      idempotencyRef.current = null;
      setProcessingMode(null);
      setCheckoutStage("confirmed");

      // Fire purchase ONLY after backend confirms the booking.
      trackEvent("purchase", {
        city: city.name,
        serviceId: currentService.id,
        serviceName: currentService.name,
        packageId: selectedPackage.id,
        packageName: selectedPackage.name,
        value: confirmed.totalPrice,
        transactionId: confirmed.orderId,
        isSimulated: false,
      });
    } catch {
      setProcessingMode(null);
      setCheckoutStage("configure");
      setFormError(
        "Unable to connect right now. Please check your internet connection and try again."
      );
    }
  };

  const handleCopyPin = async () => {
    if (!bookingResult?.completionPin || typeof navigator === "undefined") {
      return;
    }
    try {
      await navigator.clipboard.writeText(bookingResult.completionPin);
      setCopiedPin(true);
      setTimeout(() => setCopiedPin(false), 2000);
    } catch {
      setCopiedPin(false);
    }
  };

  const resetBooking = () => {
    setCheckoutStage("configure");
    setProcessingMode(null);
    setBookingResult(null);
    setCopiedPin(false);
    setFormError(null);
    idempotencyRef.current = null;
    pendingOrderRef.current = null;
  };

  return (
    <section
      id="booking"
      className="bg-[#F8F7F1] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            Direct Online Booking
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
            Your Cleaner Home Starts With One Booking.
          </h2>
          <p className="mt-2.5 text-sm text-[#777D77] sm:text-base">
            Transparent pricing, instant slot selection, and secure online or pay-after-service options.
          </p>
        </div>

        {checkoutStage === "confirmed" && bookingResult ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-white p-8 text-center shadow-lg ring-1 ring-[#174C38]/15 sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE9DD] text-[#174C38]">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <span className="mt-4 inline-block rounded-full bg-[#C7E86B]/50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#174C38]">
              Pay After Service &bull; {bookingResult.status}
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-[#202520] sm:text-3xl">
              Booking Confirmed!
            </h3>
            <p className="mt-2 text-sm text-[#777D77]">
              Booking ID:{" "}
              <span className="font-bold text-[#202520]">
                {bookingResult.orderId}
              </span>
            </p>

            {bookingResult.completionPin && (
              <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-[#174C38]/20 bg-[#DCE9DD]/45 px-5 py-4">
                <p className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#174C38]">
                  <KeyRound className="h-3.5 w-3.5" />
                  Completion PIN
                </p>
                <div className="mt-1.5 flex items-center justify-center gap-3">
                  <span className="text-3xl font-extrabold tracking-[0.2em] text-[#174C38]">
                    {bookingResult.completionPin}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPin}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#174C38] ring-1 ring-[#174C38]/20 hover:bg-[#F8F7F1]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedPin ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] text-[#202520]/75">
                  Share this PIN with your XeroDirt crew only after the cleaning
                  is completed.
                </p>
              </div>
            )}

            <div className="mt-6 rounded-2xl bg-[#F8F7F1] p-5 text-left text-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#777D77]">Service &amp; Package</p>
                  <p className="font-bold text-[#202520]">
                    {currentService.name} — {selectedPackage.name}
                    {effectiveQuantity > 1 && (
                      <span className="ml-1 text-xs font-semibold text-[#174C38]">
                        ({effectiveQuantity} {unitLabel})
                      </span>
                    )}
                    {selectedAddons.length > 0 && (
                      <span className="mt-0.5 block text-xs font-medium text-[#777D77]">
                        Add-ons: {selectedAddons.map((a) => a.name).join(", ")}
                        {effectiveQuantity > 1 ? ` (×${effectiveQuantity} each)` : ""}
                      </span>
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#777D77]">City</p>
                  <p className="font-bold text-[#202520]">{city.name}</p>
                </div>
                <div>
                  <p className="text-xs text-[#777D77]">Date &amp; Time Slot</p>
                  <p className="font-bold text-[#202520]">
                    {selectedDate} &bull; {selectedSlot}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#777D77]">
                    Total Payable (After Service)
                  </p>
                  <p className="font-bold text-[#174C38]">
                    &#8377;{bookingResult.totalPrice.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-[#777D77]">
              No payment is charged now. Pay via Cash, UPI, or Card after your
              service is complete.
              {bookingResult.isNewAccount
                ? " A XeroDirt account has been created for your phone number so you can track this order in the app."
                : ""}
            </p>

            <button
              type="button"
              onClick={resetBooking}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113A2A]"
            >
              Book Another Service
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmitBooking}
            className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start"
          >
            {/* Left 7 Columns: Steps 1 to 4 */}
            <div className="space-y-6 lg:col-span-7">
              {/* Step 1: Select Service */}
              <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-[#202520]/8 sm:p-7">
                <h3 className="text-base font-bold text-[#202520] sm:text-lg">
                  1. Choose Cleaning Service
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {city.services.map((svc) => {
                    const active = svc.id === currentService.id;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => handleSelectService(svc.id)}
                        className={`cursor-pointer rounded-2xl border px-3 py-3 text-left text-xs font-bold transition-all sm:text-sm ${
                          active
                            ? "border-[#174C38] bg-[#174C38] text-white shadow-sm"
                            : "border-[#202520]/10 bg-[#F8F7F1] text-[#202520] hover:border-[#174C38]/50"
                        }`}
                      >
                        {svc.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Select Package */}
              <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-[#202520]/8 sm:p-7">
                <h3 className="text-base font-bold text-[#202520] sm:text-lg">
                  2. Select Package
                </h3>
                {hasFurnishingFilter && (
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#F8F7F1] p-1.5 ring-1 ring-[#202520]/8">
                    {(
                      [
                        { id: "unfurnished", label: "Unfurnished" },
                        { id: "furnished", label: "Fully Furnished" },
                      ] as const
                    ).map((tab) => {
                      const active = selectedFurnishing === tab.id;
                      const minPrice = Math.min(
                        ...currentService.packages
                          .filter((p) => p.furnishing === tab.id)
                          .map((p) => p.price)
                      );
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleSelectFurnishing(tab.id)}
                          className={`cursor-pointer rounded-xl px-3 py-2.5 text-center transition-all ${
                            active
                              ? "bg-[#174C38] text-white shadow-sm"
                              : "text-[#202520] hover:bg-white/80"
                          }`}
                        >
                          <p className="text-xs font-bold sm:text-sm">
                            {tab.label}
                          </p>
                          <p
                            className={`text-[11px] ${
                              active ? "text-[#DCE9DD]" : "text-[#777D77]"
                            }`}
                          >
                            From &#8377;{minPrice.toLocaleString("en-IN")}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
                <div className="mt-4 space-y-3">
                  {visiblePackages.map((pkg) => {
                    const isSelected = pkg.id === selectedPackage.id;
                    return (
                      <div
                        key={pkg.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleSelectPackage(pkg)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleSelectPackage(pkg);
                          }
                        }}
                        className={`cursor-pointer rounded-2xl border p-4 transition-all sm:p-5 ${
                          isSelected
                            ? "border-[#174C38] bg-[#DCE9DD]/35 ring-1 ring-[#174C38]"
                            : "border-[#202520]/10 bg-[#F8F7F1]/60 hover:border-[#174C38]/40"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-base font-bold text-[#202520]">
                                {pkg.name}
                              </span>
                              {pkg.popular && (
                                <span className="rounded-full bg-[#C7E86B] px-2.5 py-0.5 text-[11px] font-bold text-[#174C38]">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-[#777D77]">
                              {pkg.subtitle} &bull; Est. {pkg.duration}
                            </p>
                            {(() => {
                              const dynamicTip = getBundleTip(
                                pkg,
                                isSelected ? effectiveQuantity : 1
                              );
                              return dynamicTip ? (
                                <p className="mt-2 inline-flex items-start gap-1.5 rounded-lg bg-[#DCE9DD]/60 px-2.5 py-1 text-[11px] font-semibold text-[#174C38]">
                                  <Lightbulb className="mt-0.5 h-3 w-3 shrink-0 text-[#174C38]" />
                                  <span>Tip: {dynamicTip}</span>
                                </p>
                              ) : null;
                            })()}
                          </div>

                          <div className="text-right">
                            <p className="text-lg font-extrabold text-[#174C38]">
                              &#8377;{pkg.price.toLocaleString("en-IN")}
                            </p>
                            {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                              <p className="text-xs text-[#777D77] line-through">
                                &#8377;{pkg.originalPrice.toLocaleString("en-IN")}
                              </p>
                            )}
                            {pkg.isPricePlaceholder && (
                              <span className="text-[10px] text-[#777D77]">
                                Editable tariff
                              </span>
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <div className="mt-4 space-y-4 border-t border-[#202520]/10 pt-3.5">
                            {pkg.bundlePricing && (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#174C38]/15 bg-white px-3.5 py-2.5"
                              >
                                <div>
                                  <p className="text-xs font-semibold uppercase tracking-wider text-[#202520]">
                                    Number of{" "}
                                    {pkg.quantityUnitLabel?.plural || "units"}
                                  </p>
                                  <p className="text-[11px] text-[#777D77]">
                                    {bundleSavings > 0 ? (
                                      <span className="font-semibold text-[#174C38]">
                                        Bundle price applied — you save &#8377;
                                        {bundleSavings.toLocaleString("en-IN")}!
                                      </span>
                                    ) : (
                                      `Up to ${maxQuantity} ${pkg.quantityUnitLabel?.plural || "units"} per booking`
                                    )}
                                  </p>
                                </div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-[#174C38] px-2 py-1 text-white">
                                  <button
                                    type="button"
                                    disabled={effectiveQuantity <= 1}
                                    onClick={() =>
                                      setSelectedQuantity((q) => Math.max(1, q - 1))
                                    }
                                    aria-label="Decrease quantity"
                                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-40"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="min-w-[1.5rem] text-center text-sm font-bold">
                                    {effectiveQuantity}
                                  </span>
                                  <button
                                    type="button"
                                    disabled={effectiveQuantity >= maxQuantity}
                                    onClick={() =>
                                      setSelectedQuantity((q) =>
                                        Math.min(maxQuantity, q + 1)
                                      )
                                    }
                                    aria-label="Increase quantity"
                                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-40"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            )}

                            {pkg.addons && pkg.addons.length > 0 && (
                              <div onClick={(e) => e.stopPropagation()}>
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#202520]">
                                  Optional Add-ons
                                </p>
                                <div className="mt-2 space-y-2">
                                  {pkg.addons.map((addon) => {
                                    const checked = selectedAddonIds.includes(addon.id);
                                    return (
                                      <label
                                        key={addon.id}
                                        className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
                                          checked
                                            ? "border-[#174C38] bg-white"
                                            : "border-[#202520]/10 bg-white/70 hover:border-[#174C38]/40"
                                        }`}
                                      >
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          onChange={() => handleToggleAddon(addon.id)}
                                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#174C38]"
                                        />
                                        <div className="min-w-0 flex-1">
                                          <div className="flex flex-wrap items-center justify-between gap-x-2 text-xs font-semibold text-[#202520]">
                                            <span>{addon.name}</span>
                                            <span className="text-[#174C38]">
                                              +&#8377;{addon.price.toLocaleString("en-IN")}
                                            </span>
                                          </div>
                                          {addon.note && (
                                            <p className="mt-1 flex items-start gap-1 text-[11px] font-medium text-amber-800">
                                              <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-600" />
                                              <span>{addon.note}</span>
                                            </p>
                                          )}
                                        </div>
                                      </label>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-[#174C38]">
                                Package Inclusions
                              </p>
                              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                                {pkg.inclusions.map((inc) => (
                                  <li
                                    key={inc}
                                    className="flex items-start gap-1.5 text-xs text-[#202520]"
                                  >
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#174C38]" />
                                    <span>{inc}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {pkg.exclusions && pkg.exclusions.length > 0 && (
                              <div className="rounded-xl bg-red-50/70 p-3">
                                <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
                                  Exclusions
                                </p>
                                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                                  {pkg.exclusions.map((exc) => (
                                    <li
                                      key={exc}
                                      className="flex items-start gap-1.5 text-xs text-[#4B524B]"
                                    >
                                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                                      <span>{exc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {pkg.scopeNote && (
                              <p className="rounded-lg bg-white/80 px-3 py-1.5 text-[11px] text-[#777D77]">
                                {pkg.scopeNote}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Date & Time Slot */}
              <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-[#202520]/8 sm:p-7">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#202520] sm:text-lg">
                  <Calendar className="h-4 w-4 text-[#174C38]" />
                  3. Pick Date &amp; Time Slot
                </h3>

                <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-7">
                  {upcomingDates.map((d) => {
                    const active = selectedDate === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => handleDateSelect(d.iso)}
                        className={`cursor-pointer rounded-2xl border p-2.5 text-center transition-all ${
                          active
                            ? "border-[#174C38] bg-[#174C38] text-white"
                            : "border-[#202520]/10 bg-[#F8F7F1] text-[#202520] hover:border-[#174C38]/40"
                        }`}
                      >
                        <p className="text-[11px] font-medium opacity-80">
                          {d.day}
                        </p>
                        <p className="mt-0.5 text-xs font-bold">{d.label}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleSlotSelect(slot)}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                          active
                            ? "border-[#174C38] bg-[#DCE9DD]/60 text-[#174C38] ring-1 ring-[#174C38]"
                            : "border-[#202520]/10 bg-[#F8F7F1] text-[#202520] hover:border-[#174C38]/40"
                        }`}
                      >
                        <Clock className="h-4 w-4 shrink-0" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Contact & Address Details */}
              <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-[#202520]/8 sm:p-7">
                <h3 className="text-base font-bold text-[#202520] sm:text-lg">
                  4. Your Contact &amp; Address Details
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="xd-name"
                      className="mb-1.5 block text-xs font-semibold text-[#202520]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="xd-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={
                        city.id === "bangalore"
                          ? "e.g. Karthik Rao"
                          : "e.g. Rohan Kulkarni"
                      }
                      className="h-11 w-full rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-3.5 text-sm text-[#202520] focus:border-[#174C38] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="xd-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#202520]"
                    >
                      Mobile Number (10 digits) *
                    </label>
                    <input
                      ref={phoneInputRef}
                      id="xd-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="h-11 w-full rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-3.5 text-sm text-[#202520] focus:border-[#174C38] focus:bg-white focus:outline-none"
                    />
                  </div>
                  {/* Firebase Sign-In Card (required for all bookings) */}
                  <div className="sm:col-span-2">
                    <FirebaseAuthCard
                      user={authUser}
                      authLoading={authLoading}
                      defaultPhone={customerPhone}
                      useExternalPhone
                      onChangeNumberRequest={() => phoneInputRef.current?.focus()}
                      compact
                      title="Sign in required to complete your booking"
                      subtitle="Verify with Phone OTP (sent to your number above) or Google to securely link your booking."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="xd-email"
                      className="mb-1.5 block text-xs font-semibold text-[#202520]"
                    >
                      Email (Optional — for invoice)
                    </label>
                    <input
                      id="xd-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-11 w-full rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-3.5 text-sm text-[#202520] focus:border-[#174C38] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="xd-address"
                      className="mb-1.5 block text-xs font-semibold text-[#202520]"
                    >
                      Flat No., Building / Society &amp; Landmark *
                    </label>
                    <input
                      id="xd-address"
                      type="text"
                      required
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder={
                        city.id === "bangalore"
                          ? "e.g. B-402, Prestige Shantiniketan, Whitefield"
                          : "e.g. B-402, Rohan Leher, Near Pancard Club Rd"
                      }
                      className="h-11 w-full rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-3.5 text-sm text-[#202520] focus:border-[#174C38] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="xd-pincode"
                      className="mb-1.5 block text-xs font-semibold text-[#202520]"
                    >
                      PIN Code {requiresAuthForSubmit || authUser ? "*" : "(Optional)"}
                    </label>
                    <input
                      id="xd-pincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) =>
                        setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      placeholder={city.serviceableLocalities[0]?.pincodes[0] || "411057"}
                      className="h-11 w-full rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-3.5 text-sm text-[#202520] focus:border-[#174C38] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="xd-notes"
                      className="mb-1.5 block text-xs font-semibold text-[#202520]"
                    >
                      Special Instructions (Optional)
                    </label>
                    <input
                      id="xd-notes"
                      type="text"
                      maxLength={500}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Call on arrival, parking info"
                      className="h-11 w-full rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-3.5 text-sm text-[#202520] focus:border-[#174C38] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Sticky Order Summary & Payment */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-[#202520]/10 sm:p-8">
                <div className="flex items-center justify-between border-b border-[#202520]/10 pb-4">
                  <h3 className="text-lg font-extrabold text-[#202520]">
                    Order Summary
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE9DD] px-2.5 py-1 text-[11px] font-bold text-[#174C38]">
                    <Sparkles className="h-3 w-3" />
                    {city.name}
                  </span>
                </div>

                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Service</span>
                    <span className="font-semibold text-[#202520]">
                      {currentService.name}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Package</span>
                    <span className="text-right font-semibold text-[#202520]">
                      {selectedPackage.name}
                      {effectiveQuantity > 1 && (
                        <span className="ml-1 text-xs font-medium text-[#174C38]">
                          ({effectiveQuantity} {unitLabel})
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Slot</span>
                    <span className="text-right font-semibold text-[#202520]">
                      {selectedDate} &bull; {selectedSlot}
                    </span>
                  </div>
                </div>

                {/* Transparent Price Breakdown */}
                <div className="mt-6 space-y-2.5 border-t border-[#202520]/10 pt-5 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">
                      Service Price
                      {effectiveQuantity > 1
                        ? ` (${effectiveQuantity} ${unitLabel})`
                        : ""}
                    </span>
                    <span className="font-semibold text-[#202520]">
                      {bundleSavings > 0 && (
                        <span className="mr-1.5 text-xs font-normal text-[#777D77] line-through">
                          &#8377;
                          {bundlePricingSummary.regularTotal.toLocaleString("en-IN")}
                        </span>
                      )}
                      &#8377;{packageSubtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  {bundleSavings > 0 && (
                    <div className="flex justify-between text-xs text-[#174C38]">
                      <span className="font-medium">
                        Multi-{selectedPackage.quantityUnitLabel?.singular || "unit"} bundle savings
                      </span>
                      <span className="font-bold">
                        &#8722;&#8377;{bundleSavings.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  {selectedAddons.map((addon) => (
                    <div key={addon.id} className="flex justify-between gap-2">
                      <span className="text-[#777D77]">
                        {addon.name}
                        {effectiveQuantity > 1 ? ` × ${effectiveQuantity}` : ""}
                      </span>
                      <span className="shrink-0 font-semibold text-[#202520]">
                        +&#8377;
                        {(addon.price * effectiveQuantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between">
                    <span className="text-[#777D77]">
                      Equipment &amp; Supplies
                    </span>
                    <span className="font-semibold text-[#174C38]">
                      Included (&#8377;0)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#777D77]">Additional Charges</span>
                    <span className="font-semibold text-[#202520]">
                      &#8377;{additionalCharges}
                    </span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-[#174C38]">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Tag className="h-3.5 w-3.5" />
                        {paymentOptions.fullDiscountLabel || "Online Payment Discount"}
                      </span>
                      <span className="font-bold">
                        &#8722;&#8377;{appliedDiscount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#202520]/10 pt-3 text-base font-extrabold text-[#202520]">
                    <span>
                      {appliedDiscount > 0 ? "Discounted Order Total" : "Order Total"}
                    </span>
                    <span className="text-xl text-[#174C38]">
                      &#8377;{finalPayable.toLocaleString("en-IN")}
                    </span>
                  </div>
                  {effectivePaymentMode === "advance" && (
                    <div className="space-y-1 rounded-xl bg-[#DCE9DD]/40 px-3 py-2 text-xs">
                      <div className="flex justify-between font-bold text-[#174C38]">
                        <span>Pay Now ({paymentOptions.advancePercentage}% Advance)</span>
                        <span>&#8377;{dueNowAmount.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between text-[#202520]/75">
                        <span>Remaining After Service</span>
                        <span>
                          &#8377;{remainingAfterCheckout.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment Mode Selector (Dynamic from Firestore app_config) */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#202520]">
                      Choose Payment Option
                    </p>
                    {paymentConfigLoading && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#777D77]" />
                    )}
                  </div>

                  {paymentOptions.onlineAllowed ? (
                    <div className="space-y-2">
                      {/* Full Online */}
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPaymentMode("full");
                          setFormError(null);
                        }}
                        className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                          effectivePaymentMode === "full"
                            ? "border-[#174C38] bg-[#DCE9DD]/45 ring-1 ring-[#174C38]"
                            : "border-[#202520]/12 bg-[#F8F7F1]/60 hover:border-[#174C38]/50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5">
                            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#174C38]" />
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-bold text-[#202520]">
                                  Pay Full Online (PhonePe)
                                </span>
                                {paymentOptions.isVipPriorityEligible && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C7E86B] px-2 py-0.5 text-[10px] font-bold text-[#174C38]">
                                    <Crown className="h-2.5 w-2.5" />
                                    VIP Priority
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[11px] text-[#777D77]">
                                {paymentOptions.fullDiscountAmount > 0
                                  ? `Includes ₹${paymentOptions.fullDiscountAmount} online discount`
                                  : "UPI, Cards, NetBanking via PhonePe"}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-extrabold text-[#174C38]">
                              &#8377;
                              {paymentOptions.fullPayableAmount.toLocaleString("en-IN")}
                            </p>
                            {paymentOptions.fullDiscountAmount > 0 && (
                              <p className="text-[10px] text-[#777D77] line-through">
                                &#8377;{baseTotal.toLocaleString("en-IN")}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>

                      {/* Advance Deposit */}
                      {paymentOptions.advanceAllowed && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPaymentMode("advance");
                            setFormError(null);
                          }}
                          className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                            effectivePaymentMode === "advance"
                              ? "border-[#174C38] bg-[#DCE9DD]/45 ring-1 ring-[#174C38]"
                              : "border-[#202520]/12 bg-[#F8F7F1]/60 hover:border-[#174C38]/50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5">
                              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#174C38]" />
                              <div>
                                <p className="text-xs font-bold text-[#202520]">
                                  Pay {paymentOptions.advancePercentage}% Advance Deposit
                                </p>
                                <p className="mt-0.5 text-[11px] text-[#777D77]">
                                  Pay &#8377;
                                  {paymentOptions.advanceRemainingBalance.toLocaleString("en-IN")}{" "}
                                  after service
                                  {paymentOptions.fullDiscountAmount > 0
                                    ? " (no online discount)"
                                    : ""}
                                </p>
                              </div>
                            </div>
                            <p className="text-sm font-extrabold text-[#174C38]">
                              &#8377;
                              {paymentOptions.advanceAmount.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[#174C38]/20 bg-[#DCE9DD]/35 p-4">
                      <div className="flex items-start gap-2.5">
                        <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-[#174C38]" />
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#174C38]">
                            Pay After Service
                          </p>
                          <p className="mt-0.5 text-xs text-[#202520]/80">
                            Pay &#8377;0 now. Settle &#8377;
                            {baseTotal.toLocaleString("en-IN")} via Cash, UPI, or
                            Card once your cleaning is completed.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 ring-1 ring-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  onClick={handleBookPayClick}
                  disabled={checkoutStage === "processing"}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] py-4 text-base font-bold text-white shadow-md transition-all hover:bg-[#113A2A] disabled:opacity-70"
                >
                  {checkoutStage === "processing" &&
                  processingMode !== "pay_after_service" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      {processingLabel}
                    </>
                  ) : effectivePaymentMode === "full" ? (
                    <>
                      <CreditCard className="h-5 w-5" />
                      Pay &#8377;{dueNowAmount.toLocaleString("en-IN")} via PhonePe
                    </>
                  ) : effectivePaymentMode === "advance" ? (
                    <>
                      <Lock className="h-5 w-5" />
                      Pay &#8377;{dueNowAmount.toLocaleString("en-IN")} Advance via
                      PhonePe
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      Confirm Booking (Pay After Service)
                    </>
                  )}
                </button>

                {paymentOptions.onlineAllowed && (
                  <button
                    type="submit"
                    onClick={handlePayAfterServiceClick}
                    disabled={checkoutStage === "processing"}
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#174C38] bg-white py-3.5 text-base font-bold text-[#174C38] transition-all hover:bg-[#DCE9DD]/40 disabled:opacity-70"
                  >
                    {checkoutStage === "processing" &&
                    processingMode === "pay_after_service" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {processingLabel}
                      </>
                    ) : (
                      <>
                        <Wallet className="h-5 w-5" />
                        Pay After Service
                      </>
                    )}
                  </button>
                )}

                <div className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#777D77]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#174C38]" />
                  <span>
                    {effectivePaymentMode === "pay_after_service"
                      ? "No advance payment required — instant confirmation with completion PIN."
                      : "Secured by PhonePe Standard Checkout V2 — instant payment verification."}
                  </span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
