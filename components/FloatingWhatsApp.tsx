'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_INFO } from '@/lib/data/site';

export default function FloatingWhatsApp() {
  return (
    <a
      href={SITE_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MyCompanyWala on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#101828] px-4 text-xs font-semibold text-[#FFFFFF] shadow-[0_10px_30px_rgba(16,24,40,0.22)] ring-1 ring-[#FFFFFF]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1769E8] sm:right-6 sm:bottom-6 sm:h-12 sm:px-5"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-[#DCEAFF]" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp Expert</span>
    </a>
  );
}
