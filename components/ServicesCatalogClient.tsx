'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Clock, Search } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, ServiceCategory } from '@/lib/data/services';
import EnquiryForm from '@/components/EnquiryForm';

const GROUP_TABS: { key: 'all' | ServiceCategory['group']; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'incorporation', label: 'Company Registration' },
  { key: 'tax', label: 'GST & Income Tax' },
  { key: 'trademark', label: 'Trademark & IP' },
  { key: 'compliance', label: 'Compliance & Changes' },
  { key: 'licenses', label: 'Licenses & Legal' },
];

export default function ServicesCatalogClient() {
  const searchParams = useSearchParams();
  const paramGroup = searchParams.get('group') as ServiceCategory['group'] | null;
  const validParamGroup =
    paramGroup && GROUP_TABS.some((t) => t.key === paramGroup) ? paramGroup : 'all';

  const [group, setGroup] = useState<'all' | ServiceCategory['group']>(validParamGroup);
  const [prevParamGroup, setPrevParamGroup] = useState(validParamGroup);
  const [query, setQuery] = useState('');

  if (validParamGroup !== prevParamGroup) {
    setPrevParamGroup(validParamGroup);
    setGroup(validParamGroup);
  }

  const visibleServices = useMemo(() => {
    const allowedCategoryIds =
      group === 'all'
        ? new Set(SERVICE_CATEGORIES.map((c) => c.id))
        : new Set(SERVICE_CATEGORIES.filter((c) => c.group === group).map((c) => c.id));

    const q = query.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      if (!allowedCategoryIds.has(svc.categoryId)) return false;
      if (!q) return true;
      return (
        svc.title.toLowerCase().includes(q) ||
        svc.categoryTitle.toLowerCase().includes(q) ||
        svc.summary.toLowerCase().includes(q)
      );
    });
  }, [group, query]);

  return (
    <div>
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-[#101828] py-16 text-[#FFFFFF] lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1769E8]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            Services Directory
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-5xl">
            Business Registration, Tax, IP & Compliance Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/75">
            Explore all MyCompanyWala advisory verticals, inspect statutory document checklists, and
            connect with our team for guided filings across India.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="border-b border-[#E6EAF0] bg-[#FFFFFF] py-5">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex flex-wrap gap-2">
            {GROUP_TABS.map((tab) => {
              const active = group === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setGroup(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1769E8] text-[#FFFFFF]'
                      : 'border border-[#E6EAF0] bg-[#F5F7FA] text-[#172033] hover:border-[#1769E8] hover:text-[#1769E8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#697586]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services (e.g. GST, LLP, FSSAI)..."
              aria-label="Search services"
              className="w-full rounded-full border border-[#E6EAF0] bg-[#F5F7FA] py-2.5 pr-4 pl-10 text-sm text-[#172033] focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Service Cards Grid */}
      <section className="bg-[#F5F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          {visibleServices.length === 0 ? (
            <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-12 text-center">
              <p className="text-xl font-bold text-[#101828]">No matching services found</p>
              <p className="mt-2 text-sm text-[#697586]">
                Reset filters or reach out to our team directly for custom compliance assistance.
              </p>
              <button
                type="button"
                onClick={() => {
                  setGroup('all');
                  setQuery('');
                }}
                className="mt-5 rounded-full bg-[#1769E8] px-6 py-2.5 text-xs font-semibold text-[#FFFFFF]"
              >
                Show All Services
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleServices.map((service) => (
                <article
                  key={service.slug}
                  className="group flex flex-col justify-between rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1769E8]/35 hover:shadow-[0_14px_34px_rgba(23,105,232,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#697586]">
                      <span className="font-semibold text-[#1769E8]">{service.categoryTitle}</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#697586]" aria-hidden="true" />
                        {service.typicalTimeline.split('·')[0].trim()}
                      </span>
                    </div>

                    <h2 className="mt-3.5 text-xl font-bold text-[#172033] group-hover:text-[#1769E8] transition-colors">
                      <Link href={`/services/${service.slug}`}>{service.title}</Link>
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#697586]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E6EAF0] pt-4">
                    <span className="text-xs text-[#697586] truncate max-w-[180px]">
                      {service.statutoryAuthority}
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FF] px-3.5 py-2 text-xs font-semibold text-[#1769E8] transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom Direct Consultation */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#E6EAF0] pt-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Custom Advisory
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#101828]">
                Need Help Selecting the Right Structure?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#697586]">
                Share your business model or statutory notice details and our team will advise you
                on applicable registrations, government fees, and timelines.
              </p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
