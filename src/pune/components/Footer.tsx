import React from "react";
import { Phone, Mail, Sparkles } from "lucide-react";
import { CityConfig } from "@/pune/types/booking";

interface FooterProps {
  city: CityConfig;
}

export default function Footer({ city }: FooterProps) {
  return (
    <footer className="border-t border-[#202520]/10 bg-[#F8F7F1] pb-24 pt-12 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#174C38] text-[#C7E86B]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-xl font-bold tracking-tight text-[#202520]">
                Xero<span className="text-[#174C38]">Dirt</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#777D77]">
              Professional cleaning. Trusted people. Honest prices. Serving{" "}
              {city.name} homes with trained crews and commercial-grade
              equipment.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#202520]">
              {city.name} Service Areas
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#777D77]">
              {city.serviceableLocalities.map((l) => l.name).join(" • ")}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#202520]">
              Contact Support
            </h3>
            <div className="mt-3 space-y-2 text-sm text-[#777D77]">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#174C38]" />
                <span>
                  {city.contact.phonePrimary} / {city.contact.phoneSecondary}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#174C38]" />
                <span>{city.contact.email}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#202520]/10 pt-6 text-center text-xs text-[#777D77] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>&copy; 2026 XeroDirt. All rights reserved.</p>
          <p className="mt-1 sm:mt-0">
            *Re-clean policy subject to applicable terms and inspection window.
          </p>
        </div>
      </div>
    </footer>
  );
}
