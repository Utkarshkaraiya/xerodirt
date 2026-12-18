"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Check,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  Wallet,
  KeyRound,
  Copy,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { CityConfig, ServiceId, ServicePackage } from "@/pune/types/booking";
import { trackEvent } from "@/pune/lib/analytics";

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
  const [localityInput, setLocalityInput] = useState<string>("");
  const [serviceability, setServiceability] = useState<
    "idle" | "checking" | "serviceable" | "unserviceable"
  >("idle");
  const [matchedArea, setMatchedArea] = useState<string>("");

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

  const [checkoutStage, setCheckoutStage] = useState<
    "configure" | "processing" | "confirmed"
  >("configure");
  const [bookingResult, setBookingResult] =
    useState<BookingConfirmation | null>(null);
  const [copiedPin, setCopiedPin] = useState(false);

  const idempotencyRef = useRef<{ fingerprint: string; id: string } | null>(
    null
  );

  // Derive active package cleanly without setState in useEffect
  const selectedPackage: ServicePackage =
    currentService.packages.find((p) => p.id === selectedPackageId) ||
    currentService.packages.find((p) => p.popular) ||
    currentService.packages[0];

  const additionalCharges = 0;
  const discount = 0;
  const finalPayable = Math.max(
    0,
    selectedPackage.price + additionalCharges - discount
  );

  const handleSelectService = (svcId: ServiceId) => {
    onServiceChange(svcId);
    setCheckoutStage("configure");
    const svc = city.services.find((s) => s.id === svcId);
    const defaultPkg =
      svc?.packages.find((p) => p.popular) || svc?.packages[0];
    if (defaultPkg) {
      setSelectedPackageId(defaultPkg.id);
    }
    trackEvent("select_service", {
      city: city.name,
      serviceId: svcId,
      serviceName: svc?.name,
    });
  };

  const handleSelectPackage = (pkg: ServicePackage) => {
    setSelectedPackageId(pkg.id);
    trackEvent("select_package", {
      city: city.name,
      serviceId: currentService.id,
      serviceName: currentService.name,
      packageId: pkg.id,
      packageName: pkg.name,
      value: pkg.price,
    });
  };

  const checkServiceability = (queryOverride?: string) => {
    const query = (queryOverride ?? localityInput).trim().toLowerCase();
    if (!query) {
      setFormError(`Please enter a ${city.name} locality or 6-digit PIN code.`);
      return;
    }
    setFormError(null);
    setServiceability("checking");

    // Simulated serviceability check against city config
    setTimeout(() => {
      const match = city.serviceableLocalities.find(
        (loc) =>
          loc.name.toLowerCase().includes(query) ||
          query.includes(loc.name.toLowerCase()) ||
          loc.pincodes.some((pin) => pin === query)
      );

      if (match) {
        setServiceability("serviceable");
        setMatchedArea(`${match.name}, ${city.name}`);
        if (/^\d{6}$/.test(query)) {
          setPincode(query);
        } else if (match.pincodes[0]) {
          setPincode((prev) => prev || match.pincodes[0]);
        }
        trackEvent("check_serviceability", {
          city: city.name,
          localityOrPincode: query,
          serviceable: true,
        });
      } else {
        setServiceability("unserviceable");
        setMatchedArea("");
        trackEvent("check_serviceability", {
          city: city.name,
          localityOrPincode: query,
          serviceable: false,
        });
      }
    }, 350);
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

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (serviceability !== "serviceable") {
      setFormError(
        `Please verify your ${city.name} locality or PIN code first.`
      );
      return;
    }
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
      setFormError("Please enter a valid 6-digit PIN code or leave it blank.");
      return;
    }
    if (!selectedDate) {
      setFormError("Please select a preferred booking date.");
      return;
    }

    const fingerprint = [
      city.id,
      currentService.id,
      selectedPackage.id,
      selectedDate,
      selectedSlot,
      cleanPhone,
      addressLine.trim().toLowerCase(),
    ].join("|");

    if (
      !idempotencyRef.current ||
      idempotencyRef.current.fingerprint !== fingerprint
    ) {
      idempotencyRef.current = {
        fingerprint,
        id: createExternalBookingId(),
      };
    }

    trackEvent("initiate_checkout", {
      city: city.name,
      serviceId: currentService.id,
      packageId: selectedPackage.id,
      value: finalPayable,
    });

    setCheckoutStage("processing");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city: city.id,
          serviceId: currentService.id,
          packageId: selectedPackage.id,
          quantity: 1,
          customerName: customerName.trim(),
          customerPhone: cleanPhone,
          customerEmail: customerEmail.trim() || undefined,
          customerAddress: addressLine.trim(),
          locality: matchedArea || undefined,
          pincode: cleanPincode || undefined,
          scheduledDate: selectedDate,
          preferredSlot: selectedSlot,
          notes: notes.trim() || undefined,
          externalBookingId: idempotencyRef.current.id,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.success) {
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
          typeof data.totalPrice === "number" ? data.totalPrice : finalPayable,
        source: data.source,
      };

      setBookingResult(confirmed);
      setCopiedPin(false);
      idempotencyRef.current = null;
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
    setBookingResult(null);
    setCopiedPin(false);
    setFormError(null);
    idempotencyRef.current = null;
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
            Transparent pricing, instant slot selection, and pay after service.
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
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#777D77]">Locality</p>
                  <p className="font-bold text-[#202520]">{matchedArea}</p>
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
            {/* Left 7 Columns: Steps 1 to 7 */}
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
                <div className="mt-4 space-y-3">
                  {currentService.packages.map((pkg) => {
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
                            <div className="flex items-center gap-2">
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
                          </div>

                          <div className="text-right">
                            <p className="text-lg font-extrabold text-[#174C38]">
                              &#8377;{pkg.price.toLocaleString("en-IN")}
                            </p>
                            {pkg.isPricePlaceholder && (
                              <span className="text-[10px] text-[#777D77]">
                                Editable tariff
                              </span>
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <div className="mt-4 border-t border-[#202520]/10 pt-3">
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
                            {pkg.scopeNote && (
                              <p className="mt-2.5 rounded-lg bg-white/80 px-3 py-1.5 text-[11px] text-[#777D77]">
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

              {/* Step 3 & 4: Serviceability Check */}
              <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-[#202520]/8 sm:p-7">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#202520] sm:text-lg">
                  <MapPin className="h-4 w-4 text-[#174C38]" />
                  3. Check {city.name} Serviceability
                </h3>
                <p className="mt-1 text-xs text-[#777D77]">
                  Enter your locality (e.g.,{" "}
                  {city.serviceableLocalities
                    .slice(0, 3)
                    .map((l) => l.name)
                    .join(", ")}
                  ) or 6-digit PIN code.
                </p>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="text"
                    value={localityInput}
                    onChange={(e) => {
                      setLocalityInput(e.target.value);
                      if (serviceability !== "idle") setServiceability("idle");
                    }}
                    placeholder={`e.g. ${city.serviceableLocalities[0]?.name} or ${city.serviceableLocalities[0]?.pincodes[0]}`}
                    className="h-11 flex-1 rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-4 text-sm text-[#202520] placeholder:text-[#777D77] focus:border-[#174C38] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => checkServiceability()}
                    disabled={serviceability === "checking"}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#174C38] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A] disabled:opacity-60"
                  >
                    {serviceability === "checking" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Check Availability"
                    )}
                  </button>
                </div>

                {/* Quick Locality Chips */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {city.serviceableLocalities.map((loc) => (
                    <button
                      key={loc.name}
                      type="button"
                      onClick={() => {
                        setLocalityInput(loc.name);
                        checkServiceability(loc.name);
                      }}
                      className="cursor-pointer rounded-full bg-[#F8F7F1] px-3 py-1 text-xs font-medium text-[#202520] ring-1 ring-[#202520]/10 hover:bg-[#DCE9DD]"
                    >
                      {loc.name}
                    </button>
                  ))}
                </div>

                {serviceability === "serviceable" && (
                  <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#DCE9DD]/70 px-3.5 py-2.5 text-xs font-semibold text-[#174C38]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      Great news! XeroDirt crew is available in {matchedArea}.
                    </span>
                  </div>
                )}

                {serviceability === "unserviceable" && (
                  <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                    <span>
                      We couldn&apos;t match that area automatically. Try one of
                      our active {city.name} hubs above or call{" "}
                      {city.contact.phonePrimary}.
                    </span>
                  </div>
                )}
              </div>

              {/* Step 5 & 6: Date & Time Slot */}
              <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-[#202520]/8 sm:p-7">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#202520] sm:text-lg">
                  <Calendar className="h-4 w-4 text-[#174C38]" />
                  4. Pick Date &amp; Time Slot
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

              {/* Step 7: Contact & Address Details */}
              <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-[#202520]/8 sm:p-7">
                <h3 className="text-base font-bold text-[#202520] sm:text-lg">
                  5. Your Contact &amp; Address Details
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
                      id="xd-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="h-11 w-full rounded-xl border border-[#202520]/15 bg-[#F8F7F1] px-3.5 text-sm text-[#202520] focus:border-[#174C38] focus:bg-white focus:outline-none"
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
                      PIN Code (Optional)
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
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Slot</span>
                    <span className="text-right font-semibold text-[#202520]">
                      {selectedDate} &bull; {selectedSlot}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Locality</span>
                    <span className="font-semibold text-[#202520]">
                      {matchedArea || "Pending check"}
                    </span>
                  </div>
                </div>

                {/* Transparent Price Breakdown */}
                <div className="mt-6 space-y-2.5 border-t border-[#202520]/10 pt-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#777D77]">Service Price</span>
                    <span className="font-semibold text-[#202520]">
                      &#8377;{selectedPackage.price.toLocaleString("en-IN")}
                    </span>
                  </div>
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
                  <div className="flex justify-between border-t border-[#202520]/10 pt-3 text-base font-extrabold text-[#202520]">
                    <span>Final Payable Amount</span>
                    <span className="text-xl text-[#174C38]">
                      &#8377;{finalPayable.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Payment Mode: Pay After Service */}
                <div className="mt-6 rounded-2xl border border-[#174C38]/20 bg-[#DCE9DD]/35 p-4">
                  <div className="flex items-start gap-2.5">
                    <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-[#174C38]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#174C38]">
                        Pay After Service
                      </p>
                      <p className="mt-0.5 text-xs text-[#202520]/80">
                        Pay &#8377;0 now. Settle &#8377;
                        {finalPayable.toLocaleString("en-IN")} via Cash, UPI, or
                        Card once your cleaning is completed.
                      </p>
                    </div>
                  </div>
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
                  disabled={checkoutStage === "processing"}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] py-4 text-base font-bold text-white shadow-md transition-all hover:bg-[#113A2A] disabled:opacity-70"
                >
                  {checkoutStage === "processing" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Confirming Booking...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      Confirm Booking (Pay After Service)
                    </>
                  )}
                </button>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#777D77]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#174C38]" />
                  <span>
                    No advance payment required — instant confirmation with
                    completion PIN.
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
