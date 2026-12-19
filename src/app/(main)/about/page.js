import Link from 'next/link';
import { Award, ShieldCheck, Clock, Sparkles, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us — XeroDirt Professional Cleaning',
  description:
    "Learn about XeroDirt, Pune & Bangalore's trusted professional cleaning service provider. Our mission, values, and commitment to cleanliness.",
};

const VALUES = [
  {
    number: '01',
    icon: Award,
    title: 'Quality First',
    desc: "Every cleaning meets our rigorous quality standards. We don't cut corners.",
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Transparency',
    desc: 'Upfront pricing with no hidden charges. What you see is what you pay.',
  },
  {
    number: '03',
    icon: Clock,
    title: 'Punctuality',
    desc: 'We value your time. Our teams always arrive on schedule, fully prepared.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Trust',
    desc: 'Background-verified staff, household-safe products, and a satisfaction guarantee.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col bg-[#F8F7F1] text-[#202520]">
      {/* Hero */}
      <section className="border-b border-[#202520]/10 bg-[#F8F7F1] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            About Us
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl lg:text-5xl">
            The XeroDirt Story
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#777D77] sm:text-lg">
            We&apos;re on a mission to make professional cleaning accessible,
            transparent, and reliable for every home in Pune &amp; Bangalore.
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              Our Mission
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              Making Pune &amp; Bangalore Homes Sparkle, One at a Time
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4B524B]">
              <p>
                XeroDirt was born from a simple observation — finding reliable,
                professional cleaning services shouldn&apos;t be hard. We started
                with washroom cleaning and quickly expanded to cover everything
                a modern household needs.
              </p>
              <p>
                Today, we serve over 5,000 homes across Pune &amp; Bangalore
                with a team of 50+ trained professionals. Our commitment to
                quality, transparency, and customer satisfaction has earned us a
                4.9★ rating on Google.
              </p>
              <p>
                From a single washroom clean to full apartment deep cleaning and
                recurring monthly plans — XeroDirt is your trusted partner for a
                cleaner, fresher home.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/pune#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A]"
              >
                Book a Cleaning
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/partner"
                className="inline-flex items-center rounded-full border border-[#202520]/18 bg-white px-6 py-3 text-sm font-semibold text-[#202520] transition-colors hover:border-[#174C38] hover:text-[#174C38]"
              >
                Join Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-[#DCE9DD] shadow-lg ring-1 ring-[#202520]/10">
              <img
                src="/images/hero-apartment.jpg"
                alt="Freshly cleaned XeroDirt apartment living space"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#F8F7F1] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              Our Values
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              What We Stand For
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-xs ring-1 ring-[#202520]/8 transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="absolute right-5 top-4 text-4xl font-black text-[#DCE9DD]/70">
                    {v.number}
                  </span>
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#174C38] text-[#C7E86B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="relative mt-6 text-lg font-bold text-[#202520]">
                    {v.title}
                  </h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-[#777D77]">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              Find Us
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
              Our Location
            </h2>
            <p className="mt-2.5 text-base text-[#777D77]">
              Visit us or find us on Google Maps.
            </p>
          </div>
          <div className="mt-10 h-[380px] overflow-hidden rounded-3xl border border-[#202520]/10 shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d945.4501035673498!2d73.6873654!3d18.5828005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bbce8fd8c319%3A0xded3b1e3a34a6bdf!2sXerodirt!5e0!3m2!1sen!2sin!4v1713000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Xerodirt Location"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#174C38] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready for a Spotless Home?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#DCE9DD]">
            Choose your city and book a trained XeroDirt crew in under two
            minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/pune"
              className="inline-flex items-center gap-2 rounded-full bg-[#C7E86B] px-7 py-3.5 text-sm font-bold text-[#174C38] transition-transform hover:scale-[1.02]"
            >
              Book in Pune
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/bangalore"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Book in Bangalore
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
