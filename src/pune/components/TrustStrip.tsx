import React from "react";
import { Home, Star, Users, Award } from "lucide-react";
import { TrustMetric } from "@/pune/types/booking";

interface TrustStripProps {
  metrics: TrustMetric[];
}

const ICONS = [Home, Star, Users, Award];

export default function TrustStrip({ metrics }: TrustStripProps) {
  return (
    <section
      aria-label="Trust and Social Proof"
      className="border-y border-[#202520]/10 bg-white py-6 sm:py-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {metrics.map((metric, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={metric.id}
              className="flex items-center gap-3.5 sm:justify-center"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCE9DD]/70 text-[#174C38]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold tracking-tight text-[#202520] sm:text-2xl">
                  {metric.value}
                </p>
                <p className="text-xs font-medium text-[#777D77] sm:text-sm">
                  {metric.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
