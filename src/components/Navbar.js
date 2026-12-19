'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, X, Sparkles, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/partner' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const cityRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cityRef.current && !cityRef.current.contains(e.target)) {
        setCityOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#202520]/10 bg-[#F8F7F1]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: XeroDirt Logo / Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2 text-[#174C38] focus:outline-none"
          aria-label="XeroDirt Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#174C38] text-[#C7E86B]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#202520]">
            Xero<span className="text-[#174C38]">Dirt</span>
          </span>
        </Link>

        {/* Center: Primary Navigation (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href !== '/#services' &&
              pathname &&
              pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'font-semibold text-[#174C38]'
                    : 'text-[#202520]/80 hover:text-[#174C38]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: City Dropdown + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative" ref={cityRef}>
            <button
              type="button"
              onClick={() => setCityOpen((prev) => !prev)}
              aria-label="Select City"
              aria-expanded={cityOpen}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#202520]/15 bg-white px-3 text-xs font-semibold text-[#202520] transition-colors hover:border-[#174C38] focus:border-[#174C38] focus:outline-none sm:px-3.5 sm:text-sm"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#174C38]" />
              <span>City</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[#777D77] transition-transform duration-150 ${
                  cityOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {cityOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-40 overflow-hidden rounded-2xl bg-white py-1.5 shadow-lg ring-1 ring-[#202520]/10"
              >
                <Link
                  href="/pune"
                  role="menuitem"
                  onClick={() => setCityOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#202520] transition-colors hover:bg-[#DCE9DD]/50 hover:text-[#174C38]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#174C38]" />
                  Pune
                </Link>
                <Link
                  href="/bangalore"
                  role="menuitem"
                  onClick={() => setCityOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#202520] transition-colors hover:bg-[#DCE9DD]/50 hover:text-[#174C38]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#174C38]" />
                  Bangalore
                </Link>
              </div>
            )}
          </div>

          <Link
            href={pathname === '/' ? '/#booking' : '/pune#booking'}
            className="hidden rounded-full bg-[#174C38] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#113A2A] active:scale-[0.98] sm:inline-flex"
          >
            Book a Cleaning
          </Link>

          {/* Mobile compact CTA */}
          <Link
            href={pathname === '/' ? '/#booking' : '/pune#booking'}
            className="inline-flex rounded-full bg-[#174C38] px-3 py-1.5 text-xs font-semibold text-white sm:hidden"
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#202520]/10 bg-white text-[#202520] lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#202520]/10 bg-[#F8F7F1] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-base font-medium text-[#202520] transition-colors hover:bg-[#DCE9DD]/50 hover:text-[#174C38]"
              >
                {link.label}
              </Link>
            ))}

            <div className="my-2 border-t border-[#202520]/10 pt-3">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-[#777D77]">
                Service Cities
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 px-1">
                <Link
                  href="/pune"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#202520]/15 bg-white py-2 text-sm font-semibold text-[#202520] hover:border-[#174C38] hover:text-[#174C38]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#174C38]" />
                  Pune
                </Link>
                <Link
                  href="/bangalore"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#202520]/15 bg-white py-2 text-sm font-semibold text-[#202520] hover:border-[#174C38] hover:text-[#174C38]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#174C38]" />
                  Bangalore
                </Link>
              </div>
            </div>

            <Link
              href={pathname === '/' ? '/#booking' : '/pune#booking'}
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full rounded-full bg-[#174C38] py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#113A2A]"
            >
              Book Your Cleaning Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
