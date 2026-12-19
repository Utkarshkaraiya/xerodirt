'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, ArrowLeft, Package } from 'lucide-react';

export default function OrdersHistory() {
  const [orders, setOrders] = useState([]);
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem('xerodirt_order_history')) || [];
    const savedPhone = localStorage.getItem('xerodirt_phone') || '';
    setOrders(savedHistory);
    setPhone(savedPhone);
  }, []);

  return (
    <div className="flex flex-col bg-[#F8F7F1] text-[#202520]">
      <section className="border-b border-[#202520]/10 bg-[#F8F7F1] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            My Orders
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl">
            Your Cleaning History
          </h1>
          <p className="mt-3 text-base text-[#777D77]">
            Here&apos;s a summary of the services you&apos;ve booked on this
            device.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {phone && (
            <p className="mb-6 text-sm text-[#777D77]">
              Showing orders for:{' '}
              <strong className="font-semibold text-[#202520]">
                +91 {phone}
              </strong>
            </p>
          )}

          {orders.length === 0 ? (
            <div className="rounded-3xl bg-[#F8F7F1] p-12 text-center ring-1 ring-[#202520]/8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE9DD] text-[#174C38]">
                <Package className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-[#202520]">
                No orders yet
              </h2>
              <p className="mt-2 text-sm text-[#777D77]">
                You haven&apos;t placed any cleaning bookings on this device.
              </p>
              <Link
                href="/#booking"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113A2A]"
              >
                Book a Cleaning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, idx) => (
                <article
                  key={idx}
                  className="rounded-3xl bg-[#F8F7F1] p-6 ring-1 ring-[#202520]/8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#777D77]">
                      Order ID: {order.id}
                    </span>
                    <span className="rounded-full bg-[#DCE9DD] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#174C38]">
                      {order.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#202520]">
                    {order.services.join(', ')}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-5 text-sm text-[#4B524B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#174C38]" />
                      {order.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[#174C38]" />
                      {order.time}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#202520]/10 pt-4">
                    <span className="text-sm font-medium text-[#777D77]">
                      Amount Paid
                    </span>
                    <span className="text-xl font-extrabold text-[#174C38]">
                      ₹{order.total}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174C38] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
