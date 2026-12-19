'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi Xerodirt!\n\nName: ${formData.name}\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
    window.open(
      `https://wa.me/917558597336?text=${encodeURIComponent(text)}`,
      '_blank'
    );
  };

  return (
    <div className="flex flex-col bg-[#F8F7F1] text-[#202520]">
      {/* Hero */}
      <section className="border-b border-[#202520]/10 bg-[#F8F7F1] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            Contact Us
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl lg:text-5xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#777D77] sm:text-lg">
            Have questions? Need a custom quote? We&apos;re just a message away.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#202520] sm:text-3xl">
              Let&apos;s Talk
            </h2>
            <p className="mt-2.5 text-base text-[#777D77]">
              Whether you want to book a service, get a custom quote, or have a
              question — our support team is here to help.
            </p>

            {/* Info Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href="tel:+917965597219"
                className="flex items-start gap-3.5 rounded-3xl bg-[#F8F7F1] p-5 ring-1 ring-[#202520]/8 transition-colors hover:ring-[#174C38]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DCE9DD] text-[#174C38]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#777D77]">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#202520]">
                    +91 79655 97219
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/917558597336"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-3xl bg-[#F8F7F1] p-5 ring-1 ring-[#202520]/8 transition-colors hover:ring-[#174C38]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DCE9DD] text-[#174C38]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#777D77]">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#202520]">
                    +91 75585 97336
                  </p>
                </div>
              </a>

              <a
                href="mailto:info@xerodirt.com"
                className="flex items-start gap-3.5 rounded-3xl bg-[#F8F7F1] p-5 ring-1 ring-[#202520]/8 transition-colors hover:ring-[#174C38]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DCE9DD] text-[#174C38]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#777D77]">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#202520]">
                    info@xerodirt.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-3xl bg-[#F8F7F1] p-5 ring-1 ring-[#202520]/8">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DCE9DD] text-[#174C38]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#777D77]">
                    Locations
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#202520]">
                    Pune &amp; Bangalore
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-4 rounded-3xl bg-[#F8F7F1] p-6 ring-1 ring-[#202520]/8 sm:p-7"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-semibold text-[#202520]"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  placeholder="Enter your name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-2xl border border-[#202520]/12 bg-white px-4 py-3 text-sm text-[#202520] outline-none transition-colors focus:border-[#174C38]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-sm font-semibold text-[#202520]"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="contact-phone"
                  placeholder="Enter your 10-digit mobile number"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full rounded-2xl border border-[#202520]/12 bg-white px-4 py-3 text-sm text-[#202520] outline-none transition-colors focus:border-[#174C38]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-[#202520]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell us what you need..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-y rounded-2xl border border-[#202520]/12 bg-white px-4 py-3 text-sm text-[#202520] outline-none transition-colors focus:border-[#174C38]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#113A2A]"
              >
                Send via WhatsApp
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[420px] overflow-hidden rounded-3xl border border-[#202520]/10 shadow-sm">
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
        </div>
      </section>
    </div>
  );
}
