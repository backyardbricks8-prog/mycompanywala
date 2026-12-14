'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  FileCheck2,
  FileText,
  Globe,
  Headphones,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Receipt,
  Scale,
  Search,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BLOG_ARTICLES } from '@/lib/data/blog';
import { FAQS } from '@/lib/data/faqs';
import { SITE_INFO, VERIFIED_TESTIMONIALS } from '@/lib/data/site';
import EnquiryForm from '@/components/EnquiryForm';
import { GsapStaggerGrid, RevealBlock, VerifiedCounter } from '@/components/MotionWrappers';

const MARQUEE_SERVICES = [
  {
    title: 'Company Registration',
    slug: '/services/private-limited-company-registration',
    summary:
      'Incorporate Private Limited, LLP, One Person Company (OPC), Section 8, or Partnership entities seamlessly.',
    timeline: '7–10 Working Days',
    icon: Building2,
  },
  {
    title: 'GST Registration',
    slug: '/services/gst-registration-and-returns',
    summary:
      'New GSTIN registration, monthly & quarterly GSTR-1/3B filings, ITC reconciliation, and annual returns.',
    timeline: '3–7 Working Days',
    icon: Receipt,
  },
  {
    title: 'Income Tax Filing',
    slug: '/services/income-tax-return-filing',
    summary:
      'Corporate and individual ITR preparation, quarterly TDS returns (24Q/26Q/27Q), and tax compliance.',
    timeline: '2–5 Working Days',
    icon: Calculator,
  },
  {
    title: 'Trademark Registration',
    slug: '/services/trademark-registration',
    summary:
      'Brand search, Form TM-A filing, examination report replies, opposition defense, and 10-year renewals.',
    timeline: '1–2 Days Filing',
    icon: Award,
  },
  {
    title: 'Annual Compliance',
    slug: '/services/annual-compliance-private-limited',
    summary:
      'ROC annual filings (AOC-4, MGT-7, Form 8 & 11), DIR-3 KYC, XBRL reporting, and corporate changes.',
    timeline: 'Annual & Event-Based',
    icon: Landmark,
  },
  {
    title: 'FSSAI Registration',
    slug: '/services/fssai-registration',
    summary:
      'Basic FSSAI registration, State license, Central license, and annual food business returns via FoSCoS.',
    timeline: '5–15 Working Days',
    icon: Utensils,
  },
  {
    title: 'Import Export Code',
    slug: '/services/import-export-code-registration',
    summary:
      'PAN-based DGFT Import Export Code (IEC) registration and annual updates for global trade.',
    timeline: '2–4 Working Days',
    icon: Globe,
  },
  {
    title: 'Legal Documentation',
    slug: '/legal-documents',
    summary:
      'MOA/AOA drafting, LLP agreements, legal notices, affidavits, ESI/PF setup, and commercial contracts.',
    timeline: 'Custom Turnaround',
    icon: Scale,
  },
];

const BENEFITS_GRID = [
  {
    title: 'Expert Assistance',
    description:
      'Backed by 10+ years of experience handling MCA incorporations, GST, Income Tax, and IP India matters across India.',
    variant: 'blue' as const,
    icon: BadgeCheck,
  },
  {
    title: 'Transparent Process',
    description:
      'Clear separation of government challans and professional fees upfront—no hidden costs or vague commitments.',
    variant: 'white' as const,
    icon: FileCheck2,
  },
  {
    title: 'Convenient Documentation',
    description:
      'Guided KYC checklists, digital verification, and structured drafting so founders avoid repetitive physical visits.',
    variant: 'white' as const,
    icon: FileText,
  },
  {
    title: 'Dedicated Support',
    description:
      'Direct access via phone, email, and WhatsApp for timely clarification of ROC queries, tax deadlines, and trademark objections.',
    variant: 'navy' as const,
    icon: Headphones,
  },
];

const SIMPLE_PROCESS = [
  {
    step: '01',
    title: 'Share Your Requirements',
    description: 'Select your registration, tax, or compliance service and submit a quick enquiry.',
  },
  {
    step: '02',
    title: 'Get Expert Consultation',
    description: 'Discuss entity structure, document checklist, and statutory timelines with our advisor.',
  },
  {
    step: '03',
    title: 'Complete Documentation',
    description: 'Share KYC proofs digitally while our team drafts and files forms on government portals.',
  },
  {
    step: '04',
    title: 'Get Your Work Done',
    description: 'Receive your incorporation certificate, GSTIN, TM acknowledgement, or filed returns.',
  },
];

const COMPARISON_ROWS = [
  {
    aspect: 'Filing & Submissions',
    traditional: 'Multiple in-person follow-ups and fragmented paperwork',
    assisted: 'Guided digital document checklist and end-to-end online portal filing',
  },
  {
    aspect: 'Fee Transparency',
    traditional: 'Unclear fee estimates discovered mid-process',
    assisted: 'Clear upfront breakdown of government fees and professional charges',
  },
  {
    aspect: 'Compliance Continuity',
    traditional: 'Manual spreadsheet tracking with risk of missed ROC/GST dates',
    assisted: 'Proactive statutory reminders for AOC-4, MGT-7, GST, and TDS due dates',
  },
  {
    aspect: 'Multi-Domain Scope',
    traditional: 'Separate contacts for incorporation, tax, trademark, and legal drafts',
    assisted: 'Single advisory desk for MCA, GST, Income Tax, IP India, and legal agreements',
  },
];

export default function HomeSections() {
  const prefersReducedMotion = useReducedMotion();
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [selectedServiceForEnquiry, setSelectedServiceForEnquiry] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.answer.some((a) => a.toLowerCase().includes(q))
    );
  }, [faqQuery]);

  const featuredInsights = BLOG_ARTICLES.slice(0, 3);

  function handleQuickEnquiry(serviceTitle: string) {
    setSelectedServiceForEnquiry(serviceTitle);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F5F7FA] py-12 sm:py-16 lg:py-20">
        {/* Soft Blue Decorative Gradient Shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-[#DCEAFF]/85 via-[#EAF2FF]/50 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#DCEAFF]/60 to-transparent blur-2xl"
        />

        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Business Registration, Tax & Compliance Platform
              </p>

              <h1
                className="mt-4 font-bold leading-[1.1] text-[#101828]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Your Business Deserves Better Support.{' '}
                <span className="text-[#1769E8]">We Handle the Paperwork.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#697586] sm:text-lg">
                From company registration to taxation and compliance, get expert assistance for
                every stage of your business.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1769E8] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_26px_rgba(23,105,232,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#3478F6] whitespace-nowrap shrink-0"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E6EAF0] bg-[#FFFFFF] px-7 py-3.5 text-sm font-semibold text-[#172033] shadow-xs transition-all hover:border-[#1769E8] hover:text-[#1769E8] whitespace-nowrap shrink-0"
                >
                  <span>Explore Services</span>
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E6EAF0] pt-6 text-xs font-medium text-[#697586]">
                <span className="text-[#172033]">
                  <VerifiedCounter target={SITE_INFO.verifiedExperienceYears} suffix="+ Years" />{' '}
                  Experience
                </span>
                <span aria-hidden="true">·</span>
                <span>Delhi NCR & Pan-India Filings</span>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-semibold text-[#1769E8] tabular-nums hover:underline"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Right Visual Column with Soft Rounded Image & Floating UI Cards */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-[#E6EAF0] bg-[#FFFFFF] shadow-[0_20px_50px_rgba(16,24,40,0.1)]">
                  <Image
                    src="/images/hero_modern_consultancy_1797174835914.jpg"
                    alt="Business founders consulting with MyCompanyWala advisor on company incorporation and tax compliance"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>

                {/* Floating UI Card 1: Top Left */}
                <div className="hidden sm:flex items-center gap-3 rounded-2xl border border-[#E6EAF0] bg-[#FFFFFF]/95 px-4 py-3 shadow-[0_12px_32px_rgba(16,24,40,0.1)] backdrop-blur-xs sm:absolute sm:top-5 sm:-left-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#172033]">SPICe+ Incorporation</p>
                    <p className="text-[11px] text-[#697586]">Pvt Ltd · LLP · OPC · Section 8</p>
                  </div>
                </div>

                {/* Floating UI Card 2: Bottom Right */}
                <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#E6EAF0] bg-[#FFFFFF]/95 px-4 py-3.5 shadow-[0_12px_32px_rgba(16,24,40,0.1)] backdrop-blur-xs sm:mt-0 sm:absolute sm:-right-4 sm:bottom-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1769E8] text-[#FFFFFF]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#172033]">End-to-End Advisory</p>
                      <p className="text-[11px] text-[#697586]">
                        MCA · GST · Income Tax · Trademarks
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/services"
                    className="rounded-full bg-[#EAF2FF] px-3 py-1.5 text-[11px] font-semibold text-[#1769E8] hover:bg-[#DCEAFF] whitespace-nowrap"
                  >
                    All Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section aria-label="Core business pillars" className="border-y border-[#E6EAF0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {[
              {
                title: 'Business Registration',
                sub: 'Pvt Ltd, LLP, OPC & Startups',
                href: '/services/private-limited-company-registration',
                icon: Building2,
              },
              {
                title: 'Tax & GST',
                sub: 'GSTIN, GSTR, ITR & TDS Returns',
                href: '/services/gst-registration-and-returns',
                icon: Receipt,
              },
              {
                title: 'Legal Compliance',
                sub: 'ROC Filings, XBRL & Contracts',
                href: '/services/annual-compliance-private-limited',
                icon: FileCheck2,
              },
              {
                title: 'Trademark Protection',
                sub: 'TM-A Filing, Objections & Renewal',
                href: '/services/trademark-registration',
                icon: Award,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#E6EAF0] bg-[#F5F7FA]/60 p-4 transition-all hover:border-[#1769E8]/40 hover:bg-[#FFFFFF] hover:shadow-[0_8px_24px_rgba(23,105,232,0.08)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8] transition-colors group-hover:bg-[#1769E8] group-hover:text-[#FFFFFF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#172033] group-hover:text-[#1769E8] transition-colors">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[#697586]">{item.sub}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICES: Everything Your Business Needs */}
      <section id="services" className="scroll-mt-20 bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Our Services
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#101828] sm:text-4xl">
                Everything Your Business Needs
              </h2>
              <p className="mt-2.5 max-w-2xl text-base text-[#697586]">
                Explore specialized corporate, taxation, licensing, and legal solutions tailored
                for Indian startups, SMEs, and established enterprises.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769E8] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All 25+ Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <GsapStaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MARQUEE_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <article
                  key={svc.title}
                  data-stagger-item
                  className="group flex flex-col justify-between rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1769E8]/35 hover:shadow-[0_14px_34px_rgba(23,105,232,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#1769E8]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium text-[#697586] tabular-nums">
                        {svc.timeline}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#172033] group-hover:text-[#1769E8] transition-colors">
                      <Link href={svc.slug}>{svc.title}</Link>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#697586]">{svc.summary}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#E6EAF0] pt-4">
                    <Link
                      href={svc.slug}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3.5 py-2.5 text-xs font-semibold text-[#1769E8] transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF] whitespace-nowrap"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleQuickEnquiry(svc.title)}
                      className="rounded-xl border border-[#E6EAF0] px-3 py-2.5 text-xs font-semibold text-[#172033] transition-colors hover:border-[#1769E8] hover:text-[#1769E8]"
                    >
                      Enquire
                    </button>
                  </div>
                </article>
              );
            })}
          </GsapStaggerGrid>

          {/* Secondary Quick Links for Conversions, Changes & Agreements */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E6EAF0] bg-[#FFFFFF] px-6 py-4 text-sm">
            <span className="text-[#697586]">
              Looking for <strong className="text-[#172033]">Business Conversions</strong>,{' '}
              <strong className="text-[#172033]">Company Name/Address Changes</strong>, or{' '}
              <strong className="text-[#172033]">Commercial Agreements</strong>?
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1769E8]">
              <Link href="/services?group=compliance" className="hover:underline">
                Company Changes & Conversions
              </Link>
              <span aria-hidden="true" className="text-[#E6EAF0]">|</span>
              <Link href="/agreements" className="hover:underline">
                Agreements & Deeds
              </Link>
              <span aria-hidden="true" className="text-[#E6EAF0]">|</span>
              <Link href="/about" className="hover:underline">
                About MyCompanyWala
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS: Why Businesses Choose Us (Blue & White Alternating Blocks) */}
      <section className="border-y border-[#E6EAF0] bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
              Why Businesses Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#101828] sm:text-4xl">
              Reliable Guidance Built for Growing Enterprises
            </h2>
            <p className="mt-3 text-base text-[#697586]">
              Headquartered in Pratap Nagar, New Delhi with branches in Janakpuri and Faridabad,
              MyCompanyWala combines 10+ years of domain experience with modern online workflows.
            </p>
          </div>

          <GsapStaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BENEFITS_GRID.map((item) => {
              const Icon = item.icon;
              const isBlue = item.variant === 'blue';
              const isNavy = item.variant === 'navy';
              const darkStyle = isBlue || isNavy;

              return (
                <div
                  key={item.title}
                  data-stagger-item
                  className={`rounded-[20px] p-8 transition-all ${
                    isBlue
                      ? 'bg-[#1769E8] text-[#FFFFFF] shadow-[0_14px_34px_rgba(23,105,232,0.2)]'
                      : isNavy
                        ? 'bg-[#101828] text-[#FFFFFF] shadow-[0_14px_34px_rgba(16,24,40,0.16)]'
                        : 'border border-[#E6EAF0] bg-[#F5F7FA] text-[#172033]'
                  }`}
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                      darkStyle ? 'bg-[#FFFFFF]/15 text-[#FFFFFF]' : 'bg-[#EAF2FF] text-[#1769E8]'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      darkStyle ? 'text-[#FFFFFF]/85' : 'text-[#697586]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* 5. PROCESS: Getting Started Is Simple (4-Step Horizontal Timeline) */}
      <section className="bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#101828] sm:text-4xl">
              Getting Started Is Simple
            </h2>
            <p className="mt-3 text-base text-[#697586]">
              Four straightforward steps from your initial consultation to completed statutory filings.
            </p>
          </div>

          <GsapStaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SIMPLE_PROCESS.map((item, idx) => (
              <div
                key={item.step}
                data-stagger-item
                className="relative rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(16,24,40,0.03)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1769E8] text-xs font-bold text-[#FFFFFF] tabular-nums">
                    {item.step}
                  </span>
                  {idx < SIMPLE_PROCESS.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#1769E8]/50 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#172033]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#697586]">{item.description}</p>
              </div>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* 6. COMPARISON TABLE: Business Compliance Without the Hassle */}
      <section className="border-y border-[#E6EAF0] bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
              Structured Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#101828] sm:text-4xl">
              Business Compliance Without the Hassle
            </h2>
            <p className="mt-3 text-base text-[#697586]">
              See how an assisted digital advisory workflow compares to managing traditional
              statutory paperwork manually.
            </p>
          </div>

          <RevealBlock className="mt-10 overflow-hidden rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] shadow-[0_8px_30px_rgba(16,24,40,0.05)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E6EAF0] bg-[#F5F7FA]">
                    <th className="px-6 py-4 text-xs font-bold tracking-wider text-[#697586] uppercase">
                      Process Stage
                    </th>
                    <th className="px-6 py-4 text-xs font-bold tracking-wider text-[#697586] uppercase">
                      Traditional Paperwork
                    </th>
                    <th className="bg-[#EAF2FF]/70 px-6 py-4 text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                      MyCompanyWala Assisted Process
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EAF0] text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect}>
                      <td className="px-6 py-5 font-semibold text-[#172033]">{row.aspect}</td>
                      <td className="px-6 py-5 text-[#697586]">
                        <div className="flex items-start gap-2">
                          <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#697586]" aria-hidden="true" />
                          <span>{row.traditional}</span>
                        </div>
                      </td>
                      <td className="bg-[#EAF2FF]/30 px-6 py-5 font-medium text-[#172033]">
                        <div className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1769E8]" aria-hidden="true" />
                          <span>{row.assisted}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 7. TESTIMONIALS: Genuine Existing Reviews Only */}
      <section className="bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Client Experiences
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#101828] sm:text-4xl">
                What Our Clients Say
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769E8] hover:underline"
            >
              <span>About Our Practice</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_TESTIMONIALS.map((review) => (
              <article
                key={review.name}
                className="flex flex-col justify-between rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(16,24,40,0.04)]"
              >
                <p className="text-sm leading-relaxed text-[#172033]">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-[#E6EAF0] pt-4">
                  <p className="text-sm font-bold text-[#101828]">{review.name}</p>
                  <p className="text-xs text-[#697586]">{review.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LATEST INSIGHTS & GUIDES */}
      <section className="border-t border-[#E6EAF0] bg-[#FFFFFF] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Guides & Regulatory Updates
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#101828] sm:text-3xl">
                Latest Compliance Insights
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769E8] hover:underline whitespace-nowrap"
            >
              <span>View All Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredInsights.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(23,105,232,0.1)]"
              >
                <div>
                  <Link
                    href={`/blog/${post.id}/${post.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-[#F5F7FA]"
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#697586]">
                      <span className="font-semibold text-[#1769E8]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold leading-snug text-[#172033] group-hover:text-[#1769E8] transition-colors">
                      <Link href={`/blog/${post.id}/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#697586] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[#E6EAF0] px-6 py-3.5">
                  <Link
                    href={`/blog/${post.id}/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1769E8] hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ: Minimal Expandable Accordion */}
      <section className="border-t border-[#E6EAF0] bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Help & Clarity
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#101828]">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#697586]">
                Find answers regarding DSC, DIN, Company Registration, GST registration thresholds,
                Trademark timelines, and Annual ROC compliance.
              </p>

              <div className="mt-6 relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#697586]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Search questions (DSC, DIN, GST)..."
                  aria-label="Search frequently asked questions"
                  className="w-full rounded-xl border border-[#E6EAF0] bg-[#FFFFFF] py-2.5 pr-4 pl-10 text-sm text-[#172033] placeholder:text-[#697586] focus:border-[#1769E8] focus:outline-none"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-8 text-center text-sm text-[#697586]">
                  No questions matched &ldquo;{faqQuery}&rdquo;. Contact our team below for direct guidance.
                </div>
              ) : (
                filteredFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="overflow-hidden rounded-2xl border border-[#E6EAF0] bg-[#FFFFFF] transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                      >
                        <div>
                          <span className="block text-[11px] font-bold tracking-wide text-[#1769E8] uppercase">
                            {faq.category}
                          </span>
                          <span className="mt-0.5 block text-base font-bold text-[#172033]">
                            {faq.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#697586] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#1769E8]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-panel-${faq.id}`}
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.16 }}
                            className="border-t border-[#E6EAF0] px-6 py-4 space-y-2 text-sm leading-relaxed text-[#697586]"
                          >
                            {faq.answer.map((line, i) => (
                              <p key={i}>{line}</p>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION: Let's Get Your Business Moving */}
      <section id="contact" className="scroll-mt-20 border-t border-[#E6EAF0] bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                  Talk to an Advisor
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#101828] sm:text-4xl">
                  Let&apos;s Get Your Business Moving
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#697586]">
                  Connect with our New Delhi compliance desk via phone, WhatsApp, or email—or send
                  your details using the enquiry form.
                </p>
              </div>

              <div className="space-y-4 rounded-[20px] border border-[#E6EAF0] bg-[#F5F7FA] p-6 text-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#697586]">Phone & Helpline</p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-bold text-[#172033] tabular-nums hover:text-[#1769E8]"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    <span className="mx-2 text-[#697586]">/</span>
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
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#697586]">Email</p>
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
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#697586]">Head Office & Branches</p>
                    <p className="font-medium text-[#172033]">{SITE_INFO.headOffice}</p>
                    <p className="mt-0.5 text-xs text-[#697586]">
                      Branches: {SITE_INFO.branches}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#101828] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1769E8]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Support</span>
                  </a>
                  <a
                    href={SITE_INFO.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAF0] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#172033] transition-colors hover:border-[#1769E8] hover:text-[#1769E8]"
                  >
                    <span>View Map</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-[#E6EAF0] bg-[#F5F7FA]">
                <iframe
                  title="My Companywala Services Private Limited New Delhi Location"
                  src={SITE_INFO.googleMapsEmbedUrl}
                  className="h-52 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm defaultService={selectedServiceForEnquiry} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
