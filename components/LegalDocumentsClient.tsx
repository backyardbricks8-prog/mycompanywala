'use client';

import React, { useMemo, useState } from 'react';
import { Check, FileText, Search } from 'lucide-react';
import { LEGAL_DOCUMENTS, LegalDocumentTemplate } from '@/lib/data/legal-docs';
import EnquiryForm from '@/components/EnquiryForm';

const DOC_CATEGORIES: ('All' | LegalDocumentTemplate['category'])[] = [
  'All',
  'Legal Notices',
  'Corporate & ROC Forms',
  'Corporate Letters',
  'Affidavits',
  'Applications',
];

export default function LegalDocumentsClient() {
  const [category, setCategory] = useState<'All' | LegalDocumentTemplate['category']>('All');
  const [query, setQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState('Legal Documentation & Notices');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEGAL_DOCUMENTS.filter((doc) => {
      if (category !== 'All' && doc.category !== category) return false;
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  function requestDraft(title: string) {
    setSelectedDoc(`Legal Document: ${title}`);
    const el = document.getElementById('legal-doc-enquiry');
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
            Legal Documentation Repository
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-5xl">
            Legal Notices, Affidavits, Corporate Letters & Statutory Forms
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/75">
            Access standardized Indian business formats—from Section 138 cheque bounce notices and
            ROC resolutions to MOA/AOA templates, NOCs, and sworn affidavits.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E6EAF0] bg-[#FFFFFF] py-5">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex flex-wrap gap-2">
            {DOC_CATEGORIES.map((cat) => (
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
              placeholder="Search notices, MOA, NOC, affidavits..."
              aria-label="Search legal documents"
              className="w-full rounded-full border border-[#E6EAF0] bg-[#F5F7FA] py-2.5 pr-4 pl-10 text-sm text-[#172033] focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          {filtered.length === 0 ? (
            <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-12 text-center">
              <p className="text-xl font-bold text-[#101828]">No matching legal documents found</p>
              <p className="mt-2 text-sm text-[#697586]">
                Reset filters or request a custom notice/draft using the enquiry form below.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-5 rounded-full bg-[#1769E8] px-6 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
              >
                Show All Legal Documents
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((doc) => (
                <article
                  id={doc.id}
                  key={doc.id}
                  className="scroll-mt-24 flex flex-col justify-between rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(16,24,40,0.04)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1769E8]">{doc.category}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1769E8]">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-[#172033]">{doc.title}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#697586]">{doc.summary}</p>
                    <p className="mt-3 text-xs text-[#172033]">
                      <span className="font-semibold">When used:</span> {doc.whenUsed}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#E6EAF0] pt-4">
                      {doc.keyElements.map((el) => (
                        <li key={el} className="flex items-start gap-2 text-xs text-[#172033]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1769E8]" aria-hidden="true" />
                          <span>{el}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#E6EAF0] pt-4">
                    <button
                      type="button"
                      onClick={() => requestDraft(doc.title)}
                      className="w-full rounded-full bg-[#EAF2FF] py-2.5 text-xs font-semibold text-[#1769E8] transition-colors hover:bg-[#1769E8] hover:text-[#FFFFFF]"
                    >
                      Request Custom Draft
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div
            id="legal-doc-enquiry"
            className="mt-20 grid grid-cols-1 gap-10 border-t border-[#E6EAF0] pt-16 lg:grid-cols-12 scroll-mt-24"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                Tailored Legal Drafting
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#101828]">
                Need a Document Customized for Your Situation?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#697586]">
                Share your transaction details or notice particulars. Our legal team prepares
                enforceable, jurisdiction-ready drafts tailored to your company or dispute.
              </p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm defaultService={selectedDoc} compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
