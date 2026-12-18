"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Wrench, CheckCircle2, ArrowRight } from "lucide-react";
import { CityConfig } from "@/pune/types/booking";

interface HeroSectionProps {
  city: CityConfig;
  onBookClick: () => void;
}

export default function HeroSection({ city, onBookClick }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F1] pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Copy & CTA */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#DCE9DD] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#174C38]">
            <span className="h-2 w-2 rounded-full bg-[#174C38]" />
            Now Serving {city.name} &bull; Direct Online Booking
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#202520] sm:text-4xl lg:text-5xl">
            {city.heroHeadline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#777D77] sm:text-lg">
            {city.heroSubheadline}
          </p>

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
              onClick={onBookClick}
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

          {/* Reassurance Line */}
          <p className="mt-4 text-xs font-medium text-[#777D77] sm:text-sm">
            Easy online booking. Transparent pricing. Professional service.
          </p>
        </div>

        {/* Right Column: Authentic Indian Home Lifestyle Image */}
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

            {/* Subtle editorial badge */}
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
  );
}
