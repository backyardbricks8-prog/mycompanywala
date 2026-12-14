import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-[#F5F7FA] py-24 lg:py-36">
      <div className="mx-auto max-w-[760px] px-4 text-center sm:px-6">
        <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 text-3xl font-bold text-[#101828] sm:text-5xl">
          The Requested Page Could Not Be Located
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#697586]">
          Explore our complete directory of company registration, GST, trademark, legal
          documentation, and compliance services.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#1769E8] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[#E6EAF0] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#172033] transition-colors hover:border-[#1769E8] hover:text-[#1769E8]"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
