import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#F8F7F1] px-4 py-24 text-center">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-10 shadow-sm ring-1 ring-[#202520]/8">
        <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#174C38]">
          404
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#202520]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#777D77]">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
