import React from "react";
import { Clock, RotateCcw, Sparkles, ArrowRight } from "lucide-react";

interface PainPointsSectionProps {
  onBookClick: () => void;
}

const PAIN_POINTS = [
  {
    icon: Clock,
    title: "No Time",
    description:
      "Work, family, and life already take up enough of your time. Cleaning shouldn't take over your weekends too.",
  },
  {
    icon: RotateCcw,
    title: "Never-Ending Mess",
    description:
      "Just when you think you've finished cleaning, the dust, stains, and mess return.",
  },
  {
    icon: Sparkles,
    title: "Not Satisfied With Quick Cleaning",
    description:
      "A quick wipe isn't always enough. Some areas need professional attention and the right equipment.",
  },
];

export default function PainPointsSection({
  onBookClick,
}: PainPointsSectionProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
            Your Weekends Were Not Made for Cleaning.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl bg-[#F8F7F1] p-7 ring-1 ring-[#202520]/8 transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCE9DD] text-[#174C38]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#202520]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#777D77] sm:text-base">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-lg font-semibold text-[#202520]">
            Let the professionals take care of the mess.
          </p>
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#174C38] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#113A2A]"
          >
            Book a Professional Cleaning
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
