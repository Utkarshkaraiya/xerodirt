"use client";

import React, { useState, useEffect } from "react";
import { CITIES } from "@/pune/config/cities";
import { CityId, ServiceId } from "@/pune/types/booking";
import { trackEvent } from "@/pune/lib/analytics";
import Header from "@/pune/components/Header";
import HeroSection from "@/pune/components/HeroSection";
import TrustStrip from "@/pune/components/TrustStrip";
import ServicesSection from "@/pune/components/ServicesSection";
import PainPointsSection from "@/pune/components/PainPointsSection";
import WhyChooseSection from "@/pune/components/WhyChooseSection";
import HowItWorksSection from "@/pune/components/HowItWorksSection";
import BeforeAfterSection from "@/pune/components/BeforeAfterSection";
import ReviewsSection from "@/pune/components/ReviewsSection";
import BookingCheckoutSection from "@/pune/components/BookingCheckoutSection";
import FaqSection from "@/pune/components/FaqSection";
import FinalCtaSection from "@/pune/components/FinalCtaSection";
import Footer from "@/pune/components/Footer";
import MobileStickyCta from "@/pune/components/MobileStickyCta";

interface CityLandingPageProps {
  initialCityId?: CityId;
}

export default function CityLandingPage({
  initialCityId = "pune",
}: CityLandingPageProps) {
  const [cityId, setCityId] = useState<CityId>(initialCityId);
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId>("bathroom-cleaning");

  const city = CITIES[cityId];

  useEffect(() => {
    trackEvent("page_view", { city: city.name });
  }, [city.name]);

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectServiceFromCard = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    const svc = city.services.find((s) => s.id === serviceId);
    trackEvent("view_service", {
      city: city.name,
      serviceId,
      serviceName: svc?.name,
    });
    scrollToBooking();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F7F1] text-[#202520]">
      {/* Section 1: Sticky Header */}
      <Header
        cityId={cityId}
        onCityChange={setCityId}
        onBookClick={scrollToBooking}
      />

      <main className="flex-1">
        {/* Section 2: Hero Section */}
        <HeroSection city={city} onBookClick={scrollToBooking} />

        {/* Section 3: Trust & Social Proof Strip */}
        <TrustStrip metrics={city.trustMetrics} />

        {/* Section 4: Services */}
        <ServicesSection
          services={city.services}
          onSelectService={handleSelectServiceFromCard}
          onBookClick={scrollToBooking}
        />

        {/* Section 5: Pain Points */}
        <PainPointsSection onBookClick={scrollToBooking} />

        {/* Section 6: Why Choose XeroDirt? */}
        <WhyChooseSection onBookClick={scrollToBooking} />

        {/* Section 7: How It Works */}
        <HowItWorksSection onBookClick={scrollToBooking} />

        {/* Section 8: Before & After */}
        <BeforeAfterSection />

        {/* Section 9: Customer Reviews */}
        <ReviewsSection reviews={city.reviews} />

        {/* Section 10: Pricing / Booking Section */}
        <BookingCheckoutSection
          city={city}
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />

        {/* Section 11: FAQ */}
        <FaqSection faqs={city.faqs} />

        {/* Section 12: Final CTA */}
        <FinalCtaSection onBookClick={scrollToBooking} />
      </main>

      <Footer city={city} />

      {/* Mobile Sticky Bottom Booking CTA */}
      <MobileStickyCta onBookClick={scrollToBooking} />
    </div>
  );
}
