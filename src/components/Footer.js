import Link from 'next/link';
import { Phone, Mail, MapPin, Sparkles } from 'lucide-react';
import {
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaFacebook,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const SOCIAL_LINKS = [
  { href: 'https://wa.me/917558597336', label: 'WhatsApp', Icon: FaWhatsapp },
  { href: 'https://maps.app.goo.gl/ANGcThTrtfmNNYrm9', label: 'Google Maps', Icon: FaMapMarkerAlt },
  { href: 'https://www.instagram.com/goxerodirt', label: 'Instagram', Icon: FaInstagram },
  { href: 'https://www.youtube.com/@go_xerodirt', label: 'YouTube', Icon: FaYoutube },
  { href: 'https://x.com/goxerodirt', label: 'X', Icon: FaXTwitter },
  { href: 'https://www.facebook.com/profile.php?id=61586138220359', label: 'Facebook', Icon: FaFacebook },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#202520]/10 bg-[#F8F7F1] pb-24 pt-14 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#174C38] text-[#C7E86B]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-xl font-bold tracking-tight text-[#202520]">
                Xero<span className="text-[#174C38]">Dirt</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#777D77]">
              Professional cleaning. Trusted people. Honest prices. Serving Pune
              &amp; Bangalore homes with trained crews and commercial-grade
              equipment.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#202520]/10 bg-white text-sm text-[#202520]/80 transition-colors hover:border-[#174C38] hover:bg-[#174C38] hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Services & Cities */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#202520]">
              Services &amp; Cities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#777D77]">
              <li>
                <Link href="/pune" className="transition-colors hover:text-[#174C38]">
                  Home Cleaning in Pune
                </Link>
              </li>
              <li>
                <Link href="/bangalore" className="transition-colors hover:text-[#174C38]">
                  Home Cleaning in Bangalore
                </Link>
              </li>
              <li>
                <Link href="/category/bathroom-cleaning" className="transition-colors hover:text-[#174C38]">
                  Bathroom Cleaning
                </Link>
              </li>
              <li>
                <Link href="/category/kitchen-cleaning" className="transition-colors hover:text-[#174C38]">
                  Kitchen Cleaning
                </Link>
              </li>
              <li>
                <Link href="/category/flat-cleaning" className="transition-colors hover:text-[#174C38]">
                  Flat Deep Cleaning
                </Link>
              </li>
              <li>
                <Link href="/category/subscription" className="transition-colors hover:text-[#174C38]">
                  Subscription Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#202520]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#777D77]">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#174C38]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-[#174C38]">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/partner" className="transition-colors hover:text-[#174C38]">
                  Careers &amp; Partners
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#174C38]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/book" className="transition-colors hover:text-[#174C38]">
                  Cart &amp; Checkout
                </Link>
              </li>
              <li>
                <Link href="/myorders" className="transition-colors hover:text-[#174C38]">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#202520]">
              Contact Support
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#777D77]">
              <a
                href="tel:+917965597219"
                className="flex items-center gap-2.5 transition-colors hover:text-[#174C38]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#174C38]" />
                <span>+91 79655 97219</span>
              </a>
              <a
                href="https://wa.me/917558597336"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#174C38]"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0 text-[#174C38]" />
                <span>+91 75585 97336</span>
              </a>
              <a
                href="mailto:info@xerodirt.com"
                className="flex items-center gap-2.5 transition-colors hover:text-[#174C38]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#174C38]" />
                <span>info@xerodirt.com</span>
              </a>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#174C38]" />
                <span>Pune &amp; Bangalore, India</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#202520]/10 pt-6 text-center text-xs text-[#777D77] sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} XeroDirt. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacypolicy" className="hover:text-[#174C38]">
              Privacy Policy
            </Link>
            <Link href="/termsofservice" className="hover:text-[#174C38]">
              Terms of Service
            </Link>
            <span>*Re-clean policy subject to terms.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
