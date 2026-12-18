"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ServiceId, ServiceItem } from "@/pune/types/booking";

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (serviceId: ServiceId) => void;
  onBookClick: () => void;
}

export default function ServicesSection({
  services,
  onSelectService,
  onBookClick,
}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#F8F7F1] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
            Your Home. Our Cleaning Crew. Zero Hassle.
          </h2>
          <p className="mt-3 text-base text-[#777D77] sm:text-lg">
            From everyday mess to deep cleaning, find the right service for your
            home.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#202520]/8 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCE9DD]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#202520]">
                    {service.name}
                  </h3>
                </div>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#777D77]">
                  {service.description}
                </p>

                <div className="mt-5 border-t border-[#202520]/8 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[#777D77]">
                      Starting at
                    </span>
                    <div className="text-right">
                      <span className="text-xl font-extrabold text-[#174C38]">
                        &#8377;{service.startingPrice.toLocaleString("en-IN")}
                      </span>
                      {service.priceUnit && (
                        <span className="ml-1 text-xs font-medium text-[#777D77]">
                          {service.priceUnit}
                        </span>
                      )}
                    </div>
                  </div>
                  {service.isPricePlaceholder && (
                    <p className="mt-1 text-[11px] text-[#777D77]">
                      *Plan pricing configurable per home
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#174C38] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A]"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Section Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#174C38] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#113A2A]"
          >
            Book Your Cleaning Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
