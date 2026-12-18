"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface ComparisonPair {
  id: "bathroom" | "kitchen" | "living";
  label: string;
  caption: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}

const COMPARISONS: ComparisonPair[] = [
  {
    id: "bathroom",
    label: "Bathroom Cleaning",
    caption: "Hard-water limescale & soap-scum removal demonstration",
    beforeSrc: "/images/ba-bathroom-before.jpg",
    afterSrc: "/images/ba-bathroom-after.jpg",
    beforeAlt: "Bathroom sink and tiles before deep cleaning (demonstration)",
    afterAlt: "Bathroom sink and tiles after deep cleaning (demonstration)",
  },
  {
    id: "kitchen",
    label: "Kitchen Cleaning",
    caption: "Stove, granite counter & backsplash degreasing demonstration",
    beforeSrc: "/images/ba-kitchen-before.jpg",
    afterSrc: "/images/ba-kitchen-after.jpg",
    beforeAlt: "Indian kitchen stove and counter before degreasing (demonstration)",
    afterAlt: "Indian kitchen stove and counter after degreasing (demonstration)",
  },
  {
    id: "living",
    label: "Home Interior",
    caption: "Vitrified tile floor & living space refresh demonstration",
    beforeSrc: "/images/ba-living-before.jpg",
    afterSrc: "/images/ba-living-after.jpg",
    beforeAlt: "Living room floor and table before cleaning (demonstration)",
    afterAlt: "Living room floor and table after cleaning (demonstration)",
  },
];

export default function BeforeAfterSection() {
  const [activeTab, setActiveTab] = useState<ComparisonPair["id"]>("bathroom");
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    COMPARISONS.find((c) => c.id === activeTab) || COMPARISONS[0];

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = Math.round((x / rect.width) * 100);
    setSliderPos(percentage);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section className="bg-[#F8F7F1] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            Before &amp; After
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
            Seeing Is Believing.
          </h2>
          <p className="mt-2.5 text-sm text-[#777D77] sm:text-base">
            Drag the slider to compare before and after.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {COMPARISONS.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSliderPos(50);
                }}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#174C38] text-white shadow-sm"
                    : "bg-white text-[#202520] ring-1 ring-[#202520]/10 hover:bg-[#DCE9DD]/50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Slider */}
        <div className="mt-8 overflow-hidden rounded-3xl bg-white p-3 shadow-md ring-1 ring-[#202520]/10 sm:p-4">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={`Before and after comparison for ${current.label}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={sliderPos}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft")
                setSliderPos((p) => Math.max(0, p - 5));
              if (e.key === "ArrowRight")
                setSliderPos((p) => Math.min(100, p + 5));
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl bg-[#DCE9DD] touch-none focus:outline-none focus:ring-2 focus:ring-[#174C38]"
          >
            {/* After Image (Base) */}
            <Image
              src={current.afterSrc}
              alt={current.afterAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 900px"
              className="pointer-events-none object-cover"
            />

            {/* Before Image (Clipped) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src={current.beforeSrc}
                alt={current.beforeAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#202520]/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs">
              Before
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#174C38]/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C7E86B] backdrop-blur-xs">
              After
            </span>

            {/* Divider Line & Handle */}
            <div
              className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white shadow-md"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#174C38] text-[#C7E86B] shadow-lg">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-col items-center justify-between gap-1 px-2 text-center sm:flex-row sm:text-left">
            <p className="text-sm font-semibold text-[#202520]">
              {current.caption}
            </p>
            <span className="text-xs text-[#777D77]">
              Illustrative demonstration placeholder &bull; Replace with verified
              XeroDirt job photos
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
