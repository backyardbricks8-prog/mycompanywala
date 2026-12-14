import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  FileText,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { getServiceBySlug, SERVICES } from '@/lib/data/services';
import { SITE_INFO } from '@/lib/data/site';
import EnquiryForm from '@/components/EnquiryForm';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: `${service.title} | MyCompanyWala`,
      description: service.summary,
      type: 'article',
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const related = SERVICES.filter(
    (s) => s.slug !== service.slug && s.categoryId === service.categoryId
  ).slice(0, 3);

  const fallbackRelated =
    related.length > 0
      ? related
      : SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#101828] py-14 text-[#FFFFFF] lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1769E8]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#DCEAFF] hover:text-[#FFFFFF] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
                {service.categoryTitle}
              </p>
              <h1
                className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/80">
                {service.summary}
              </p>
            </div>

            <div className="lg:col-span-4 rounded-[20px] border border-[#FFFFFF]/15 bg-[#FFFFFF]/8 p-6 backdrop-blur-xs">
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3478F6]" aria-hidden="true" />
                  <div>
                    <p className="text-[#FFFFFF]/65">Statutory Authority</p>
                    <p className="mt-0.5 font-semibold text-[#FFFFFF]">
                      {service.statutoryAuthority}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 border-t border-[#FFFFFF]/12 pt-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#3478F6]" aria-hidden="true" />
                  <div>
                    <p className="text-[#FFFFFF]/65">Typical Timeline</p>
                    <p className="mt-0.5 font-semibold text-[#FFFFFF] tabular-nums">
                      {service.typicalTimeline}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href="#service-enquiry"
                  className="flex-1 rounded-full bg-[#1769E8] px-4 py-2.5 text-center text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6] whitespace-nowrap"
                >
                  Get Started
                </a>
                <a
                  href={`${SITE_INFO.whatsappUrl}%20Enquiry%20regarding%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FFFFFF]/25 px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#3478F6]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#DCEAFF]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Column */}
      <section className="bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Details Column */}
            <div className="lg:col-span-7 space-y-10">
              <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7">
                <h2 className="text-2xl font-bold text-[#101828]">Statutory Overview</h2>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#172033]/85">
                  {service.overview.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7">
                <h2 className="text-2xl font-bold text-[#101828]">Who Should Apply</h2>
                <ul className="mt-4 space-y-3">
                  {service.applicability.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#172033]">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#1769E8]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-2xl font-bold text-[#101828]">Documents Required</h2>
                </div>
                <ul className="mt-5 divide-y divide-[#E6EAF0]">
                  {service.documentsRequired.map((doc, idx) => (
                    <li key={doc} className="flex items-start gap-3 py-3 text-sm text-[#172033]">
                      <span className="font-mono text-xs font-semibold text-[#1769E8] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#101828]">Step-by-Step Filing Process</h2>
                <div className="mt-5 space-y-4">
                  {service.processSteps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="flex items-start gap-4 rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-5"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1769E8] text-xs font-bold text-[#FFFFFF] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#172033]">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#697586]">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7">
                <h2 className="text-2xl font-bold text-[#101828]">Key Deliverables</h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.deliverables.map((del) => (
                    <div
                      key={del}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E6EAF0] bg-[#F5F7FA] p-4 text-sm text-[#172033]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1769E8]" aria-hidden="true" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {service.faqs.length > 0 && (
                <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7">
                  <h2 className="text-2xl font-bold text-[#101828]">Common Questions</h2>
                  <div className="mt-4 divide-y divide-[#E6EAF0]">
                    {service.faqs.map((faq) => (
                      <div key={faq.question} className="py-4">
                        <h3 className="text-base font-bold text-[#172033]">{faq.question}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#697586]">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Enquiry Form */}
            <aside id="service-enquiry" className="scroll-mt-24 lg:col-span-5">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="rounded-[20px] bg-[#1769E8] p-6 text-[#FFFFFF] shadow-[0_14px_34px_rgba(23,105,232,0.22)]">
                  <p className="text-xs font-bold tracking-wider text-[#DCEAFF] uppercase">
                    Direct Consultation
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#FFFFFF]">
                    Enquire for {service.shortTitle}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#FFFFFF]/85">
                    Get transparent fee breakdowns, exact document checklists, and filing timelines
                    from our advisory desk.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 border-t border-[#FFFFFF]/20 pt-4 text-xs">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#FFFFFF] tabular-nums hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {SITE_INFO.phoneDisplay}
                    </a>
                    <a
                      href={SITE_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#FFFFFF] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Desk
                    </a>
                  </div>
                </div>

                <EnquiryForm defaultService={service.title} compact />
              </div>
            </aside>
          </div>

          {/* Related Services */}
          <div className="mt-20 border-t border-[#E6EAF0] pt-14">
            <h2 className="text-2xl font-bold text-[#101828]">Related Corporate Services</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {fallbackRelated.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 transition-all hover:-translate-y-0.5 hover:border-[#1769E8]/40 hover:shadow-[0_12px_30px_rgba(23,105,232,0.1)]"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#1769E8]">{rel.categoryTitle}</p>
                    <h3 className="mt-2 text-lg font-bold text-[#172033] group-hover:text-[#1769E8] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#697586] line-clamp-2">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1769E8]">
                    <span>Explore Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
