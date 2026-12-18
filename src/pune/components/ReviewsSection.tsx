"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { ReviewItem } from "@/pune/types/booking";

interface ReviewsSectionProps {
  reviews: ReviewItem[];
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (reviews.length === 0) return null;

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? reviews.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === reviews.length - 1 ? 0 : i + 1));

  const hasPlaceholders = reviews.some((r) => r.isPlaceholder);

  return (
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
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#202520]/15 bg-[#F8F7F1] text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#202520]/15 bg-[#F8F7F1] text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.slice(0, 3).map((_, offset) => {
            const item = reviews[(activeIndex + offset) % reviews.length];
            return (
              <article
                key={`${item.id}-${offset}`}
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
                    {item.text}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#202520]/8 pt-4">
                  <p className="text-sm font-bold text-[#202520]">
                    {item.customerName}
                  </p>
                  <p className="text-xs text-[#777D77]">
                    {item.locality} &bull; {item.serviceUsed}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dots + Placeholder Notice */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            {reviews.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                aria-label={`Go to review ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-7 bg-[#174C38]"
                    : "w-2.5 bg-[#DCE9DD] hover:bg-[#174C38]/40"
                }`}
              />
            ))}
          </div>

          {hasPlaceholders && (
            <p className="text-xs text-[#777D77]">
              *Sample review cards shown — replace with verified Google reviews
              in <code className="rounded bg-[#F8F7F1] px-1">src/config/cities.ts</code>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
