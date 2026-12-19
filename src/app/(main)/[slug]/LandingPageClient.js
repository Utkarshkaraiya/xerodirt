'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Wallet,
  SlidersHorizontal,
  CalendarClock,
  Coffee,
  Star,
  Home,
  Users,
  Award,
  MessageCircle,
} from 'lucide-react';

export default function LandingPageClient({
  page,
  relatedAreaPages,
  relatedServicePages,
}) {
  const [openFaq, setOpenFaq] = useState(0);

  const cityBookHref =
    page.parentCity?.toLowerCase().includes('bangalore') ||
    page.parentCity?.toLowerCase().includes('bengaluru')
      ? '/bangalore#booking'
      : '/pune#booking';

  const whatsappHref = `https://wa.me/917558597336?text=Hi%20Xerodirt!%20I%20need%20${encodeURIComponent(
    page.serviceName
  )}%20in%20${encodeURIComponent(page.areaName)}.`;

  return (
    <div className="flex flex-col bg-[#F8F7F1] text-[#202520]">
      {/* Hero Section */}
      <section className="bg-[#F8F7F1] pb-14 pt-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#777D77]"
          >
            <Link href="/" className="hover:text-[#174C38]">
              Home
            </Link>
            <span>/</span>
            <Link href={page.categoryRef} className="hover:text-[#174C38]">
              {page.serviceName}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#202520]">{page.areaName}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#DCE9DD] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#174C38]">
              <span className="h-2 w-2 rounded-full bg-[#174C38]" />
              {page.trustLine}
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#202520] sm:text-4xl lg:text-5xl">
              {page.heroHeading}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#777D77] sm:text-lg">
              {page.heroSubtext}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={cityBookHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174C38] px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-[#113A2A] active:scale-[0.98]"
              >
                Book Now — ₹{page.startingPrice}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#202520]/20 bg-white px-6 py-3.5 text-base font-semibold text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
              >
                <MessageCircle className="h-4 w-4 text-[#174C38]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-[#202520]/10 bg-white py-6 sm:py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Home, value: '5,000+', label: 'Homes Cleaned' },
            { icon: Star, value: '4.9★', label: 'Google Rating' },
            { icon: Users, value: '50+', label: 'Trained Pros' },
            { icon: Award, value: `₹${page.startingPrice}`, label: 'Starting Price' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3.5 sm:justify-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCE9DD]/70 text-[#174C38]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold tracking-tight text-[#202520] sm:text-2xl">
                  {value}
                </p>
                <p className="text-xs font-medium text-[#777D77] sm:text-sm">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Local Highlight Banner */}
      {page.localHighlight && (
        <div className="border-b border-[#202520]/8 bg-[#DCE9DD]/45 py-3.5 text-center">
          <p className="mx-auto max-w-4xl px-4 text-sm font-medium text-[#174C38]">
            {page.localHighlight}
          </p>
        </div>
      )}

      {/* Intro + Quick Info Card */}
      <section className="bg-[#F8F7F1] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              About This Service
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              Professional {page.serviceName} in {page.areaName}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4B524B]">
              {page.introParas.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-[#202520]/8">
              <h3 className="text-lg font-bold text-[#202520]">Quick Info</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[#174C38]" />
                  <div>
                    <p className="font-semibold text-[#202520]">Starting Price</p>
                    <p className="text-[#777D77]">₹{page.startingPrice}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#174C38]" />
                  <div>
                    <p className="font-semibold text-[#202520]">Service Area</p>
                    <p className="text-[#777D77]">
                      {page.areaName}
                      {page.parentCity ? `, ${page.parentCity}` : ', Maharashtra'}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#174C38]" />
                  <div>
                    <p className="font-semibold text-[#202520]">Duration</p>
                    <p className="text-[#777D77]">60–90 minutes</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#174C38]" />
                  <div>
                    <p className="font-semibold text-[#202520]">Guarantee</p>
                    <p className="text-[#777D77]">Satisfaction Guarantee*</p>
                  </div>
                </li>
              </ul>
              <Link
                href={page.categoryRef}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#174C38] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A]"
              >
                View All Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Why Choose XeroDirt */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              The XeroDirt Standard
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              Why Choose XeroDirt in {page.areaName}
            </h2>
            <p className="mt-3 text-base text-[#777D77]">{page.areaDescription}</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.whyChoosePoints.map((point, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-3xl bg-[#F8F7F1] p-7 ring-1 ring-[#202520]/8 transition-shadow hover:shadow-md"
              >
                <span className="absolute right-5 top-4 text-4xl font-black text-[#DCE9DD]">
                  0{i + 1}
                </span>
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#174C38] text-[#C7E86B]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="relative mt-5 text-lg font-bold text-[#202520]">
                  {point.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-[#777D77]">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Snapshot */}
      <section className="bg-[#F8F7F1] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              Transparent Pricing
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              {page.serviceName} Prices in {page.areaName}
            </h2>
            <p className="mt-3 text-base text-[#777D77]">
              No hidden charges. The price you see is the price you pay.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {page.pricingTiers.map((tier, i) => (
              <div
                key={i}
                className={`relative flex flex-col rounded-3xl bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  tier.bestseller
                    ? 'ring-2 ring-[#174C38]'
                    : 'ring-1 ring-[#202520]/8'
                }`}
              >
                {tier.bestseller && (
                  <span className="mb-3 inline-flex w-fit rounded-full bg-[#C7E86B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#174C38]">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-[#202520]">{tier.name}</h3>
                <p className="mt-4 text-3xl font-extrabold text-[#174C38]">
                  ₹{tier.price}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#777D77]">
                  {tier.highlight}
                </p>
                <Link
                  href={page.categoryRef}
                  className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#174C38] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A]"
                >
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={page.categoryRef}
              className="inline-flex items-center gap-2 rounded-full border border-[#202520]/18 bg-white px-6 py-3 text-sm font-semibold text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
            >
              View Full {page.serviceName} Plans
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              How It Works
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              Book {page.serviceName} in {page.areaName} in 3 Steps
            </h2>
          </div>

          <div className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-10 hidden h-0.5 bg-[#DCE9DD] md:block"
            />
            {[
              {
                step: '01',
                icon: SlidersHorizontal,
                title: 'Choose Your Plan',
                desc: `Browse our ${page.serviceName.toLowerCase()} options and pick what fits your home.`,
              },
              {
                step: '02',
                icon: CalendarClock,
                title: 'Pick Your Slot',
                desc: `Select a convenient date and time anywhere in ${page.areaName}.`,
              },
              {
                step: '03',
                icon: Coffee,
                title: 'Book & Relax',
                desc: 'Our trained professionals arrive on time with all equipment and supplies.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col items-start rounded-3xl bg-[#F8F7F1] p-7 ring-1 ring-[#202520]/8 md:items-center md:text-center"
                >
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#174C38] text-[#C7E86B] shadow-sm">
                    <Icon className="h-6 w-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#C7E86B] text-[11px] font-extrabold text-[#174C38]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#202520]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#777D77]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#F8F7F1] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              FAQs
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              {page.serviceName} in {page.areaName} — FAQs
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#202520]/10 rounded-3xl bg-white px-6 ring-1 ring-[#202520]/8 sm:px-8">
            {page.localFaqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-bold text-[#202520] sm:text-lg">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#174C38] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-6 text-sm leading-relaxed text-[#777D77] sm:text-base">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services in this Area */}
      {relatedServicePages.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
                More Services
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
                Other Cleaning Services in {page.areaName}
              </h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServicePages.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/${rp.slug}`}
                  className="group flex items-center justify-between rounded-3xl bg-[#F8F7F1] p-6 ring-1 ring-[#202520]/8 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <p className="text-lg font-bold text-[#202520]">
                      {rp.serviceName}
                    </p>
                    <p className="mt-0.5 text-sm text-[#777D77]">
                      in {rp.areaName}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE9DD] text-[#174C38] transition-colors group-hover:bg-[#174C38] group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Nearby Areas */}
      {relatedAreaPages.length > 0 && (
        <section className="bg-[#F8F7F1] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              Nearby Areas
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#202520] sm:text-3xl">
              {page.serviceName} in Other Areas
            </h2>
            {page.nearbyNote && (
              <p className="mt-2 text-sm text-[#777D77]">{page.nearbyNote}</p>
            )}
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              {relatedAreaPages.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/${rp.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#202520]/12 bg-white px-4 py-2 text-sm font-semibold text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#174C38]" />
                  {rp.areaName}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="bg-[#174C38] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#C7E86B]">
            Ready When You Are
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Ready for Professional {page.serviceName} in {page.areaName}?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#DCE9DD] sm:text-lg">
            Book online today with transparent pricing starting at ₹
            {page.startingPrice}.
          </p>
          <div className="mt-8">
            <Link
              href={cityBookHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#C7E86B] px-8 py-4 text-base font-bold text-[#174C38] shadow-lg transition-transform hover:scale-[1.02]"
            >
              Book Your Cleaning Now
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
