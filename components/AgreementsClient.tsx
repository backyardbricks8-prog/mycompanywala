'use client';

import React, { useMemo, useState } from 'react';
import { Check, Scale, Search } from 'lucide-react';
import { AGREEMENTS, AgreementTemplate } from '@/lib/data/legal-docs';
import EnquiryForm from '@/components/EnquiryForm';

const AGREEMENT_CATS: ('All' | AgreementTemplate['category'])[] = [
  'All',
  'Entity & Governance',
  'Property & Commercial',
  'Employment & IP',
  'Finance & Lending',
];

export default function AgreementsClient() {
  const [category, setCategory] = useState<'All' | AgreementTemplate['category']>('All');
  const [query, setQuery] = useState('');
  const [selectedAgreement, setSelectedAgreement] = useState('Commercial Agreements & Deeds');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AGREEMENTS.filter((agr) => {
      if (category !== 'All' && agr.category !== category) return false;
      if (!q) return true;
      return (
        agr.title.toLowerCase().includes(q) ||
        agr.summary.toLowerCase().includes(q) ||
        agr.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  function requestDraft(title: string) {
    setSelectedAgreement(`Agreement Drafting: ${title}`);
    const el = document.getElementById('agreement-enquiry');
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  return (
    <div>
      <section className="relative overflow-hidden bg-[#101828] py-16 text-[#FFFFFF] lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1769E8]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            Commercial Contracts & Deeds
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-5xl">
            Business Agreements, Partnership Deeds & Governance Contracts
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/75">
            Professionally structured LLP Agreements, Partnership Deeds, Rent/Lease Agreements,
            Founders’ Agreements, Loan Contracts, and NDAs drafted under Indian commercial law.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E6EAF0] bg-[#FFFFFF] py-5">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex flex-wrap gap-2">
            {AGREEMENT_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#1769E8] text-[#FFFFFF]'
                    : 'border border-[#E6EAF0] bg-[#F5F7FA] text-[#172033] hover:border-[#1769E8] hover:text-[#1769E8]'
                }`}
              >
                {cat}
              </button>
            ))}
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
              placeholder="Search LLP agreement, lease, NDA..."
              aria-label="Search agreements"
              className="w-full rounded-full border border-[#E6EAF0] bg-[#F5F7FA] py-2.5 pr-4 pl-10 text-sm text-[#172033] focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          {filtered.length === 0 ? (
            <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-12 text-center">
              <p className="text-xl font-bold text-[#101828]">No matching agreements found</p>
              <p className="mt-2 text-sm text-[#697586]">
                Reset filters or request a custom business contract using the form below.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-5 rounded-full bg-[#1769E8] px-6 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
              >
                Show All Agreements
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((agr) => (
                <article
                  id={agr.id}
                  key={agr.id}
                  className="scroll-mt-24 flex flex-col justify-between rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(16,24,40,0.04)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1769E8]">{agr.category}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                        <Scale className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-[#172033]">{agr.title}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#697586]">{agr.summary}</p>
                    <p className="mt-3 text-xs text-[#172033]">
                      <span className="font-semibold">Applicability:</span> {agr.applicability}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#E6EAF0] pt-4">
                      {agr.essentialClauses.map((clause) => (
                        <li key={clause} className="flex items-start gap-2 text-xs text-[#172033]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1769E8]" aria-hidden="true" />
                          <span>{clause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#E6EAF0] pt-4">
                    <button
                      type="button"
                      onClick={() => requestDraft(agr.title)}
                      className="w-full rounded-full bg-[#EAF2FF] py-2.5 text-xs font-semibold text-[#1769E8] transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF]"
                    >
                      Request Agreement Drafting
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div
            id="agreement-enquiry"
            className="mt-20 grid grid-cols-1 gap-10 border-t border-[#E6EAF0] pt-16 lg:grid-cols-12 scroll-mt-24"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Bespoke Contract Drafting
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#101828]">
                Draft or Review Your Business Agreement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#697586]">
                Tell us the parties, commercial terms, and stamp duty / filing context—our corporate
                drafting team will prepare an execution-ready agreement.
              </p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm defaultService={selectedAgreement} compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
