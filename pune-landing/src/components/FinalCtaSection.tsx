import React from "react";
import { ArrowRight } from "lucide-react";

interface FinalCtaSectionProps {
  onBookClick: () => void;
}

export default function FinalCtaSection({ onBookClick }: FinalCtaSectionProps) {
  return (
    <section className="bg-[#174C38] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#C7E86B]">
          Ready When You Are
        </span>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          A Cleaner Home Is Just a Few Clicks Away.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base text-[#DCE9DD] sm:text-lg">
          Stop spending your free time cleaning. Book professional home cleaning
          with XeroDirt today.
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C7E86B] px-8 py-4 text-base font-bold text-[#174C38] shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Book Your Cleaning Now
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-xs font-medium text-[#DCE9DD]/90 sm:text-sm">
          Simple booking. Professional cleaning. More time for yourself.
        </p>
      </div>
    </section>
  );
}
