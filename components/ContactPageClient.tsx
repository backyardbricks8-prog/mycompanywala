'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_INFO } from '@/lib/data/site';
import EnquiryForm from '@/components/EnquiryForm';

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <div>
      <section className="relative overflow-hidden bg-[#101828] py-16 text-[#FFFFFF] lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1769E8]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            Contact MyCompanyWala
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-5xl">
            Let&apos;s Get Your Business Moving
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/75">
            Reach our New Delhi head office, Janakpuri & Faridabad branches, or connect instantly
            via phone and WhatsApp for company incorporation, GST, trademark, or compliance support.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7 space-y-5 shadow-[0_6px_24px_rgba(16,24,40,0.04)]">
                <h2 className="text-2xl font-bold text-[#101828]">Direct Channels</h2>

                <div className="space-y-4 border-t border-[#E6EAF0] pt-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#697586]">Phone Helpline</p>
                      <a
                        href={SITE_INFO.phoneHref}
                        className="font-bold text-[#172033] tabular-nums hover:text-[#1769E8]"
                      >
                        {SITE_INFO.phoneDisplay}
                      </a>
                      <span className="mx-2 text-[#697586]">·</span>
                      <a
                        href={SITE_INFO.secondaryPhoneHref}
                        className="text-xs font-medium text-[#697586] tabular-nums hover:text-[#1769E8]"
                      >
                        {SITE_INFO.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#697586]">Email</p>
                      <a
                        href={SITE_INFO.emailHref}
                        className="font-bold text-[#172033] hover:text-[#1769E8]"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#697586]">Head Office</p>
                      <p className="font-medium text-[#172033]">{SITE_INFO.headOffice}</p>
                      <p className="mt-1 text-xs text-[#697586]">
                        Regional Branches: {SITE_INFO.branches}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#697586]">Consultation Hours</p>
                      <p className="font-medium text-[#172033]">{SITE_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#101828] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#1769E8] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Desk</span>
                  </a>
                  <a
                    href={SITE_INFO.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAF0] bg-[#F5F7FA] px-4 py-2.5 text-xs font-semibold text-[#172033] hover:border-[#1769E8] hover:text-[#1769E8]"
                  >
                    <span>Open in Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF]">
                <iframe
                  title="My Companywala Services Private Limited New Delhi Location"
                  src={SITE_INFO.googleMapsEmbedUrl}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm defaultService={initialService} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
