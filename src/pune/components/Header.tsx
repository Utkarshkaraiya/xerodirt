"use client";

import React, { useState } from "react";
import { MapPin, Menu, X, Sparkles } from "lucide-react";
import { CityId } from "@/pune/types/booking";

interface HeaderProps {
  cityId: CityId;
  onCityChange: (cityId: CityId) => void;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why XeroDirt", href: "#why-xerodirt" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
];

export default function Header({
  cityId,
  onCityChange,
  onBookClick,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#202520]/10 bg-[#F8F7F1]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: XeroDirt Logo / Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2 text-[#174C38] focus:outline-none"
          aria-label="XeroDirt Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#174C38] text-[#C7E86B]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#202520]">
            Xero<span className="text-[#174C38]">Dirt</span>
          </span>
        </a>

        {/* Centre: Navigation (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#202520]/80 transition-colors hover:text-[#174C38]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: City Selector + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex items-center">
            <MapPin className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#174C38]" />
            <select
              aria-label="Select City"
              value={cityId}
              onChange={(e) => onCityChange(e.target.value as CityId)}
              className="h-9 cursor-pointer appearance-none rounded-full border border-[#202520]/15 bg-white pl-7 pr-6 text-xs font-semibold text-[#202520] transition-colors hover:border-[#174C38] focus:border-[#174C38] focus:outline-none sm:text-sm"
            >
              <option value="pune">Pune</option>
              <option value="bangalore">Bangalore</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden cursor-pointer rounded-full bg-[#174C38] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#113A2A] active:scale-[0.98] sm:inline-flex"
          >
            Book a Cleaning
          </button>

          {/* Mobile compact CTA + Menu toggle */}
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex cursor-pointer rounded-full bg-[#174C38] px-3 py-1.5 text-xs font-semibold text-white sm:hidden"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#202520]/10 bg-white text-[#202520] lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#202520]/10 bg-[#F8F7F1] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-base font-medium text-[#202520] hover:bg-[#DCE9DD]/50 hover:text-[#174C38]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="mt-2 w-full rounded-full bg-[#174C38] py-3 text-center text-sm font-semibold text-white"
            >
              Book Your Cleaning Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
