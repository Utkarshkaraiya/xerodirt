"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface MobileStickyCtaProps {
  onBookClick: () => void;
}

export default function MobileStickyCta({ onBookClick }: MobileStickyCtaProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#202520]/10 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md sm:hidden">
      <button
        type="button"
        onClick={onBookClick}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] py-3.5 text-sm font-bold text-white shadow-sm active:scale-[0.98]"
      >
        Book Your Cleaning Now
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
