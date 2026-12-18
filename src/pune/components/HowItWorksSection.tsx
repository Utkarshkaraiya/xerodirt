import React from "react";
import { SlidersHorizontal, CalendarClock, Coffee, ArrowRight } from "lucide-react";

interface HowItWorksSectionProps {
  onBookClick: () => void;
}

const STEPS = [
  {
    step: "01",
    icon: SlidersHorizontal,
    title: "Choose Your Service",
    description: "Select the cleaning service that fits your home.",
  },
  {
    step: "02",
    icon: CalendarClock,
    title: "Pick Your Slot",
    description: "Choose a convenient date and time.",
  },
  {
    step: "03",
    icon: Coffee,
    title: "Book & Relax",
    description:
      "Complete your payment online. Our cleaning professionals take it from there.",
  },
];

export default function HowItWorksSection({
  onBookClick,
}: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
            Three Steps to a Cleaner Home.
          </h2>
        </div>

        {/* Horizontal 3-step on desktop, vertical on mobile */}
        <div className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
          {/* Connector line on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-10 hidden h-0.5 bg-[#DCE9DD] md:block"
          />

          {STEPS.map((item) => {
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
                <p className="mt-2 text-sm leading-relaxed text-[#777D77] sm:text-base">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#174C38] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#113A2A]"
          >
            Book Your Cleaning
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
