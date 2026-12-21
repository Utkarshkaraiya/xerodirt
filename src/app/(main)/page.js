'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Wrench,
  CheckCircle2,
  ArrowRight,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
} from 'lucide-react';
import { CITIES } from '@/pune/config/cities';
import { trackEvent } from '@/pune/lib/analytics';
import TrustStrip from '@/pune/components/TrustStrip';
import ServicesSection from '@/pune/components/ServicesSection';
import PainPointsSection from '@/pune/components/PainPointsSection';
import WhyChooseSection from '@/pune/components/WhyChooseSection';
import HowItWorksSection from '@/pune/components/HowItWorksSection';
import BeforeAfterSection from '@/pune/components/BeforeAfterSection';
import BookingCheckoutSection from '@/pune/components/BookingCheckoutSection';
import FaqSection from '@/pune/components/FaqSection';
import FinalCtaSection from '@/pune/components/FinalCtaSection';
import { majorCategories, testimonials, faqs as mainFaqs } from '@/data/services';

const MAIN_FAQ_ITEMS = mainFaqs.map((item, idx) => ({
  id: `main-faq-${idx}`,
  question: item.question,
  answer: item.answer,
}));

export default function HomePage() {
  const [cityId, setCityId] = useState('pune');
  const [selectedServiceId, setSelectedServiceId] = useState('bathroom-cleaning');
  const [reviewIndex, setReviewIndex] = useState(0);

  const city = CITIES[cityId];

  const pageViewTrackedRef = useRef(false);

  useEffect(() => {
    if (pageViewTrackedRef.current) return;
    pageViewTrackedRef.current = true;
    trackEvent('page_view', { city: city.name, page: 'home' });
  }, [city.name]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceFromCard = (serviceId) => {
    setSelectedServiceId(serviceId);
    const svc = city.services.find((s) => s.id === serviceId);
    trackEvent('view_service', {
      city: city.name,
      serviceId,
      serviceName: svc?.name,
    });
    scrollToBooking();
  };

  const prevReview = () =>
    setReviewIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const nextReview = () =>
    setReviewIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <div className="flex flex-col bg-[#F8F7F1] text-[#202520]">
      {/* Section 1: Hero Section (Matches /pune & /bangalore) */}
      <section className="relative overflow-hidden bg-[#F8F7F1] pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#DCE9DD] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#174C38]">
              <span className="h-2 w-2 rounded-full bg-[#174C38]" />
              Serving Pune &amp; Bangalore &bull; Direct Online Booking
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#202520] sm:text-4xl lg:text-5xl">
              {city.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#777D77] sm:text-lg">
              {city.heroSubheadline}
            </p>

            {/* Interactive City Switcher */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[#777D77]">
                <MapPin className="h-3.5 w-3.5 text-[#174C38]" />
                Choose city:
              </span>
              {(['pune', 'bangalore']).map((id) => {
                const active = cityId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCityId(id)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'bg-[#174C38] text-white shadow-sm'
                        : 'border border-[#202520]/15 bg-white text-[#202520] hover:border-[#174C38] hover:text-[#174C38]'
                    }`}
                  >
                    {CITIES[id].name}
                  </button>
                );
              })}
              <Link
                href={`/${cityId}`}
                className="ml-1 text-xs font-semibold text-[#174C38] underline-offset-4 hover:underline"
              >
                Open {city.name} page
              </Link>
            </div>

            {/* Three Trust Indicators */}
            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              <li className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-medium text-[#202520] shadow-xs ring-1 ring-[#202520]/5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#174C38]" />
                <span>Trained &amp; Verified Professionals</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-medium text-[#202520] shadow-xs ring-1 ring-[#202520]/5">
                <Wrench className="h-4 w-4 shrink-0 text-[#174C38]" />
                <span>Professional Cleaning Equipment</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-medium text-[#202520] shadow-xs ring-1 ring-[#202520]/5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#174C38]" />
                <span>Satisfaction Guarantee*</span>
              </li>
            </ul>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-[#113A2A] active:scale-[0.98]"
              >
                Book Your Cleaning Now
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-[#202520]/20 bg-white px-6 py-3.5 text-base font-semibold text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
              >
                Explore Services
              </a>
            </div>

            {/* App Store Badges (Secondary Compact Row) */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=com.xerodirt.xerodirt_app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#202520]/12 bg-white px-4 py-2 text-xs font-semibold text-[#202520] shadow-xs transition-colors hover:border-[#174C38]"
              >
                <img src="/playstore.svg" alt="Google Play" className="h-4 w-4" />
                <span>Google Play</span>
              </a>
              <a
                href="https://apps.apple.com/in/app/xerodirt/id6764423738"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#202520]/12 bg-white px-4 py-2 text-xs font-semibold text-[#202520] shadow-xs transition-colors hover:border-[#174C38]"
              >
                <img src="/apple.svg" alt="App Store" className="h-4 w-4 invert" />
                <span>App Store</span>
              </a>
              <span className="text-xs font-medium text-[#777D77]">
                Transparent pricing. Easy booking.
              </span>
            </div>
          </div>

          {/* Right Column: Hero Lifestyle Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-[#DCE9DD] shadow-xl ring-1 ring-[#202520]/10">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={city.heroImage}
                  alt={city.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#174C38]">
                    Professional Home Care
                  </p>
                  <p className="text-sm font-bold text-[#202520]">
                    Transparent packages starting ₹189
                  </p>
                </div>
                <span className="rounded-full bg-[#C7E86B] px-3 py-1 text-xs font-bold text-[#174C38]">
                  {city.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Strip */}
      <TrustStrip metrics={city.trustMetrics} />

      {/* Section 3: Services */}
      <ServicesSection
        services={city.services}
        onSelectService={handleSelectServiceFromCard}
        onBookClick={scrollToBooking}
      />

      {/* Category Quick-Browse Bar */}
      <div className="bg-[#F8F7F1] pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-3xl bg-white px-5 py-4 shadow-xs ring-1 ring-[#202520]/8">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#777D77]">
              Browse full catalog:
            </span>
            {majorCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="rounded-full border border-[#202520]/12 bg-[#F8F7F1] px-4 py-1.5 text-xs font-semibold text-[#202520] transition-colors hover:border-[#174C38] hover:bg-[#DCE9DD]/60 hover:text-[#174C38]"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Section 4: Pain Points */}
      <PainPointsSection onBookClick={scrollToBooking} />

      {/* Section 5: Why Choose XeroDirt */}
      <WhyChooseSection onBookClick={scrollToBooking} />

      {/* Section 6: How It Works */}
      <HowItWorksSection onBookClick={scrollToBooking} />

      {/* Section 7: Before & After Comparison */}
      <BeforeAfterSection />

      {/* Section 8: Verified Customer Reviews (Matches ReviewsSection UI) */}
      <section id="reviews" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
                Customer Reviews
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
                Don&apos;t Just Take Our Word for It.
              </h2>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-[#777D77]">
                <img src="/google-icon.svg" alt="Google" className="h-4 w-4" />
                <strong className="font-semibold text-[#202520]">4.9/5 Google Rating</strong>
                <span>across 500+ verified customer reviews</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous review"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#202520]/15 bg-[#F8F7F1] text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextReview}
                aria-label="Next review"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#202520]/15 bg-[#F8F7F1] text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((offset) => {
              const item = testimonials[(reviewIndex + offset) % testimonials.length];
              return (
                <article
                  key={`${item.name}-${offset}`}
                  className="flex flex-col justify-between rounded-3xl bg-[#F8F7F1] p-7 ring-1 ring-[#202520]/8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#174C38]">
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-[#174C38] text-[#174C38]"
                          />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-[#174C38]/30" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#202520] sm:text-base">
                      {item.text.length > 220
                        ? `${item.text.slice(0, 220)}...`
                        : item.text}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#202520]/8 pt-4">
                    <p className="text-sm font-bold text-[#202520]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#777D77]">
                      Verified Google Review &bull; {item.date}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              {testimonials.map((rev, idx) => (
                <button
                  key={`${rev.name}-${idx}`}
                  type="button"
                  aria-label={`Go to review ${idx + 1}`}
                  onClick={() => setReviewIndex(idx)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all ${
                    idx === reviewIndex
                      ? 'w-7 bg-[#174C38]'
                      : 'w-2.5 bg-[#DCE9DD] hover:bg-[#174C38]/40'
                  }`}
                />
              ))}
            </div>

            <a
              href="https://maps.app.goo.gl/ANGcThTrtfmNNYrm9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#202520]/15 bg-[#F8F7F1] px-5 py-2 text-xs font-semibold text-[#174C38] transition-colors hover:border-[#174C38] hover:bg-[#DCE9DD]/50"
            >
              See all reviews on Google Maps
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 9: Direct Online Booking Checkout */}
      <BookingCheckoutSection
        city={city}
        selectedServiceId={selectedServiceId}
        onServiceChange={setSelectedServiceId}
      />

      {/* Section 10: FAQs */}
      <FaqSection faqs={MAIN_FAQ_ITEMS} />

      {/* Section 11: Final Dark Forest CTA Band */}
      <FinalCtaSection onBookClick={scrollToBooking} />
    </div>
  );
}
