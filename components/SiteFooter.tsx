import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SITE_INFO } from '@/lib/data/site';

export default function SiteFooter() {
  return (
    <footer className="bg-[#101828] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1769E8] text-[#FFFFFF]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-[#FFFFFF]">
                MyCompany<span className="text-[#3478F6]">Wala</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FFFFFF]/75">
              India’s business registration, taxation, trademark protection, and statutory
              compliance platform. Backed by over 10+ years of corporate advisory experience across
              Delhi NCR and Pan-India.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-[#FFFFFF]/75">
              <a
                href={SITE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#FFFFFF]/8 px-3 py-1.5 transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF]"
              >
                Facebook
              </a>
              <a
                href={SITE_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#FFFFFF]/8 px-3 py-1.5 transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF]"
              >
                Twitter / X
              </a>
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#FFFFFF]/8 px-3 py-1.5 transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF]"
              >
                Instagram
              </a>
              <a
                href={SITE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#FFFFFF]/8 px-3 py-1.5 transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF]"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-[#DCEAFF] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFFFFF]/75">
              <li>
                <Link href="/services/private-limited-company-registration" className="hover:text-[#FFFFFF] transition-colors">
                  Private Limited Company
                </Link>
              </li>
              <li>
                <Link href="/services/limited-liability-partnership-registration" className="hover:text-[#FFFFFF] transition-colors">
                  Limited Liability Partnership
                </Link>
              </li>
              <li>
                <Link href="/services/one-person-company-registration" className="hover:text-[#FFFFFF] transition-colors">
                  One Person Company (OPC)
                </Link>
              </li>
              <li>
                <Link href="/services/gst-registration-and-returns" className="hover:text-[#FFFFFF] transition-colors">
                  GST Registration & Returns
                </Link>
              </li>
              <li>
                <Link href="/services/trademark-registration" className="hover:text-[#FFFFFF] transition-colors">
                  Trademark Registration
                </Link>
              </li>
              <li>
                <Link href="/services/income-tax-return-filing" className="hover:text-[#FFFFFF] transition-colors">
                  Income Tax & TDS Filings
                </Link>
              </li>
              <li>
                <Link href="/services/annual-compliance-private-limited" className="hover:text-[#FFFFFF] transition-colors">
                  Annual ROC Compliance
                </Link>
              </li>
              <li>
                <Link href="/services/fssai-registration" className="hover:text-[#FFFFFF] transition-colors">
                  FSSAI & IEC Licensing
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-[#DCEAFF] uppercase">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFFFFF]/75">
              <li>
                <Link href="/about" className="hover:text-[#FFFFFF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#FFFFFF] transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/legal-documents" className="hover:text-[#FFFFFF] transition-colors">
                  Legal Documents
                </Link>
              </li>
              <li>
                <Link href="/agreements" className="hover:text-[#FFFFFF] transition-colors">
                  Agreements & Deeds
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#FFFFFF] transition-colors">
                  Guides & Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFFFFF] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-[#DCEAFF] uppercase">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#FFFFFF]/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#3478F6]" aria-hidden="true" />
                <div>
                  <a href={SITE_INFO.phoneHref} className="block font-medium tabular-nums hover:text-[#FFFFFF]">
                    {SITE_INFO.phoneDisplay}
                  </a>
                  <a href={SITE_INFO.secondaryPhoneHref} className="block text-xs text-[#FFFFFF]/60 tabular-nums hover:text-[#FFFFFF]">
                    {SITE_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#3478F6]" aria-hidden="true" />
                <a href={SITE_INFO.emailHref} className="hover:text-[#FFFFFF]">
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3478F6]" aria-hidden="true" />
                <div className="leading-relaxed">
                  <p>{SITE_INFO.headOffice}</p>
                  <p className="mt-1 text-xs text-[#FFFFFF]/60">
                    Branches: {SITE_INFO.branches}
                  </p>
                </div>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1769E8] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#FFFFFF]/12 pt-8 text-xs text-[#FFFFFF]/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              © {new Date().getFullYear()} {SITE_INFO.legalEntity}. All rights reserved.
            </p>
            <span aria-hidden="true">·</span>
            <p>
              Developed by{' '}
              <a
                href="https://www.instagram.com/falconmedia.india/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#FFFFFF]/90 underline decoration-[#FFFFFF]/30 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#FFFFFF]"
              >
                Falcon Media
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#FFFFFF] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="hover:text-[#FFFFFF] transition-colors">
              Terms & Conditions
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/refund-policy" className="hover:text-[#FFFFFF] transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
