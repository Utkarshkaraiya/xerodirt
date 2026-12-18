import React from "react";
import {
  UserCheck,
  Briefcase,
  Leaf,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

interface WhyChooseSectionProps {
  onBookClick: () => void;
}

const BENEFITS = [
  {
    number: "01",
    icon: UserCheck,
    title: "Trained Professionals",
    description:
      "Cleaning handled by trained and background-verified professionals.",
  },
  {
    number: "02",
    icon: Briefcase,
    title: "Equipment & Supplies Included",
    description:
      "Our team brings the required cleaning equipment and materials.",
  },
  {
    number: "03",
    icon: Leaf,
    title: "Family-Friendly Approach",
    description:
      "Cleaning solutions selected with household safety in mind for everyday living spaces.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Satisfaction Guarantee",
    description:
      "Not satisfied with the service? XeroDirt's applicable re-clean policy gives you added peace of mind.",
  },
];

export default function WhyChooseSection({
  onBookClick,
}: WhyChooseSectionProps) {
  return (
    <section id="why-xerodirt" className="bg-[#F8F7F1] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              The XeroDirt Standard
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              Not Just Clean. Professionally Clean.
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A]"
          >
            Book Your Cleaning Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-xs ring-1 ring-[#202520]/8 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="absolute right-5 top-4 text-4xl font-black text-[#DCE9DD]/60">
                  {benefit.number}
                </span>
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#174C38] text-[#C7E86B]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-6 text-lg font-bold text-[#202520]">
                  {benefit.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-[#777D77]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
