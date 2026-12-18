"use client";

import React, { useState, useEffect } from "react";
import {
  Check,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  CreditCard,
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

function getUpcomingDates(days = 7): { iso: string; label: string; day: string }[] {
  const result: { iso: string; label: string; day: string }[] = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().split("T")[0];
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

  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [formError, setFormError] = useState<string | null>(null);

  const [checkoutStage, setCheckoutStage] = useState<
    "configure" | "processing" | "confirmed"
  >("configure");
  const [bookingRef, setBookingRef] = useState<string>("");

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

  const handleProceedToPayment = (e: React.FormEvent) => {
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
    const cleanPhone = customerPhone.replace(/\D/g, "");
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

    trackEvent("initiate_checkout", {
      city: city.name,
      serviceId: currentService.id,
      packageId: selectedPackage.id,
      value: finalPayable,
    });

    trackEvent("add_payment_info", {
      city: city.name,
      serviceId: currentService.id,
      packageId: selectedPackage.id,
      value: finalPayable,
    });

    setCheckoutStage("processing");

    // Simulated backend payment gateway confirmation
    // NOTE: Purchase event ONLY fires after backend confirmation resolves.
    setTimeout(() => {
      const generatedRef = `XD-${city.name.slice(0, 3).toUpperCase()}-${Math.floor(
        100000 + Math.random() * 900000
      )}`;
      setBookingRef(generatedRef);
      setCheckoutStage("confirmed");

      trackEvent("purchase", {
        city: city.name,
        serviceId: currentService.id,
        serviceName: currentService.name,
        packageId: selectedPackage.id,
        packageName: selectedPackage.name,
        value: finalPayable,
        transactionId: generatedRef,
        isSimulated: true,
      });
    }, 1200);
  };

  const resetBooking = () => {
    setCheckoutStage("configure");
    setFormError(null);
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
            Transparent pricing, instant slot selection, and secure online
            checkout.
          </p>
        </div>

        {checkoutStage === "confirmed" ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-white p-8 text-center shadow-lg ring-1 ring-[#174C38]/15 sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE9DD] text-[#174C38]">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <span className="mt-4 inline-block rounded-full bg-[#C7E86B]/50 px-3 py-1 text-xs font-bold text-[#174C38]">
              SIMULATED BOOKING CONFIRMATION (DEMO MODE)
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-[#202520] sm:text-3xl">
              Booking Confirmed!
            </h3>
            <p className="mt-2 text-sm text-[#777D77]">
              Reference ID:{" "}
              <span className="font-bold text-[#202520]">{bookingRef}</span>
            </p>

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
                  <p className="text-xs text-[#777D77]">Amount Paid (Simulated)</p>
                  <p className="font-bold text-[#174C38]">
                    &#8377;{finalPayable.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-[#777D77]">
              Note: No real payment was charged. Connect Razorpay / Stripe
              backend webhook in production to confirm live orders.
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
            onSubmit={handleProceedToPayment}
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

                {/* Payment Method Selection */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#777D77]">
                    Online Payment Method
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "upi", label: "UPI" },
                        { id: "card", label: "Card" },
                        { id: "netbanking", label: "NetBanking" },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-all ${
                          paymentMethod === m.id
                            ? "border-[#174C38] bg-[#DCE9DD]/60 text-[#174C38]"
                            : "border-[#202520]/10 bg-[#F8F7F1] text-[#202520]"
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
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
                      Confirming Payment...
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-5 w-5" />
                      Pay &#8377;{finalPayable.toLocaleString("en-IN")} &amp;
                      Book Now
                    </>
                  )}
                </button>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#777D77]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#174C38]" />
                  <span>
                    Simulated checkout preview — connect live payment gateway
                    before launch.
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
