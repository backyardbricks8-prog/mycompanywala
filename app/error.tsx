'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-[#F5F7FA] py-24 lg:py-32">
      <div className="mx-auto max-w-[760px] px-4 text-center sm:px-6">
        <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
          Temporary Page Error
        </p>
        <h1 className="mt-4 text-3xl font-bold text-[#101828] sm:text-4xl">
          Something Went Wrong Loading This Page
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#697586]">
          Please try refreshing this view or return to the homepage to continue exploring our
          registration, taxation, and compliance services.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-[#1769E8] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E6EAF0] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#172033] transition-colors hover:border-[#1769E8] hover:text-[#1769E8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
