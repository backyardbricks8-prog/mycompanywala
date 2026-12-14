import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_INFO, VERIFIED_TESTIMONIALS, WHY_CHOOSE_US } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about MyCompanyWala (My Companywala Services Private Limited)—over 10 years of experience in Indian company registration, tax compliance, and trademark advisory.',
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#101828] py-16 text-[#FFFFFF] lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1769E8]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            About MyCompanyWala
          </p>
          <h1
            className="mt-4 max-w-3xl text-3xl font-bold text-[#FFFFFF] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Built to Simplify Business Incorporation & Regulatory Compliance Across India.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/75">
            Operated by {SITE_INFO.legalEntity}, MyCompanyWala pairs 10+ years of statutory practice
            with accessible online workflows so entrepreneurs can focus on building their
            enterprises.
          </p>
        </div>
      </section>

      {/* Two-Column Story */}
      <section className="border-b border-[#E6EAF0] bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] sm:min-h-[400px] overflow-hidden rounded-[24px] border border-[#E6EAF0] bg-[#FFFFFF] shadow-[0_14px_40px_rgba(16,24,40,0.08)]">
                <Image
                  src="/images/about_consultancy_atelier_1797173970287.jpg"
                  alt="MyCompanyWala corporate advisory meeting in New Delhi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-bold text-[#101828]">
                A Consultative Approach to Legal, Tax & ROC Matters
              </h2>
              <p className="text-[15px] leading-relaxed text-[#172033]/85">
                MyCompanyWala.com started by offering streamlined startup registration services and
                has grown into a full-spectrum corporate consultancy covering Private Limited
                incorporations, LLPs, OPCs, GST registrations and return filings, Income Tax and
                TDS compliance, Trademark protection, and legal documentation.
              </p>
              <p className="text-[15px] leading-relaxed text-[#172033]/85">
                Rather than treating regulatory filings as opaque paperwork, our consultants walk
                each founder through entity selection, fee transparency, and post-incorporation
                statutory duties before a single form is submitted.
              </p>

              <div className="rounded-2xl border border-[#E6EAF0] bg-[#FFFFFF] p-5 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1769E8]" />
                  <div>
                    <p className="font-bold text-[#172033]">Head Office — New Delhi</p>
                    <p className="text-[#697586]">{SITE_INFO.headOffice}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1769E8]" />
                  <div>
                    <p className="font-bold text-[#172033]">Regional Branches</p>
                    <p className="text-[#697586]">{SITE_INFO.branches}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1769E8] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E6EAF0] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#172033] transition-colors hover:border-[#1769E8] hover:text-[#1769E8]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1769E8]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="border-b border-[#E6EAF0] bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
              Practice Standards
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#101828]">
              How We Work With Every Client
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.index}
                className="rounded-[20px] border border-[#E6EAF0] bg-[#F5F7FA] p-7"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF2FF] text-xs font-bold text-[#1769E8] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#172033]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#697586]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="bg-[#F5F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Client Feedback
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#101828]">
                Trusted by Entrepreneurs & SMEs
              </h2>
            </div>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1769E8] tabular-nums hover:underline"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="flex flex-col justify-between rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(16,24,40,0.04)]"
              >
                <p className="text-sm leading-relaxed text-[#172033]">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 border-t border-[#E6EAF0] pt-4">
                  <p className="text-sm font-bold text-[#101828]">{t.name}</p>
                  <p className="text-xs text-[#697586]">{t.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
