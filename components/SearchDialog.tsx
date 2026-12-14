'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, FileText, Scale, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SERVICES } from '@/lib/data/services';
import { AGREEMENTS, LEGAL_DOCUMENTS } from '@/lib/data/legal-docs';
import { BLOG_ARTICLES } from '@/lib/data/blog';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setQuery('');
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedServices = SERVICES.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.categoryTitle.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q)
    ).slice(0, q ? 6 : 4);

    const matchedDocs = LEGAL_DOCUMENTS.filter(
      (d) =>
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 2);

    const matchedAgreements = AGREEMENTS.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    ).slice(0, q ? 3 : 2);

    const matchedBlogs = BLOG_ARTICLES.filter(
      (b) =>
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 2);

    return { matchedServices, matchedDocs, matchedAgreements, matchedBlogs };
  }, [query]);

  const totalCount =
    results.matchedServices.length +
    results.matchedDocs.length +
    results.matchedAgreements.length +
    results.matchedBlogs.length;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search services, legal documents, agreements and insights"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#101828]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#E6EAF0] px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-[#1769E8]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search registrations, GST, trademark, legal notices, or guides..."
                className="w-full bg-transparent text-sm text-[#172033] placeholder:text-[#697586] focus:outline-none"
                aria-label="Search MyCompanyWala"
              />
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#697586] transition-colors hover:bg-[#F5F7FA] hover:text-[#172033]"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[68vh] overflow-y-auto px-5 py-4 space-y-6">
              {totalCount === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-lg font-bold text-[#172033]">No matching records found</p>
                  <p className="mt-1 text-sm text-[#697586]">
                    Try searching for &ldquo;Private Limited&rdquo;, &ldquo;GST&rdquo;, &ldquo;Trademark&rdquo;, or &ldquo;LLP&rdquo;.
                  </p>
                </div>
              ) : (
                <>
                  {results.matchedServices.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-bold tracking-wider text-[#697586] uppercase">
                        Services
                      </p>
                      <ul className="divide-y divide-[#E6EAF0] rounded-xl border border-[#E6EAF0]">
                        {results.matchedServices.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={handleClose}
                              className="group flex items-center justify-between gap-4 px-3.5 py-3 text-left transition-colors hover:bg-[#F5F7FA]"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#172033] group-hover:text-[#1769E8]">
                                  {service.title}
                                </p>
                                <p className="truncate text-xs text-[#697586]">
                                  {service.categoryTitle} · {service.typicalTimeline}
                                </p>
                              </div>
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#697586] group-hover:text-[#1769E8]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(results.matchedDocs.length > 0 || results.matchedAgreements.length > 0) && (
                    <div>
                      <p className="mb-2 text-xs font-bold tracking-wider text-[#697586] uppercase">
                        Legal Documents & Agreements
                      </p>
                      <ul className="divide-y divide-[#E6EAF0] rounded-xl border border-[#E6EAF0]">
                        {results.matchedDocs.map((doc) => (
                          <li key={doc.id}>
                            <Link
                              href={`/legal-documents#${doc.id}`}
                              onClick={handleClose}
                              className="group flex items-center justify-between gap-4 px-3.5 py-2.5 transition-colors hover:bg-[#F5F7FA]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1769E8]">
                                  <FileText className="h-3.5 w-3.5" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#172033] group-hover:text-[#1769E8]">
                                    {doc.title}
                                  </p>
                                  <p className="truncate text-xs text-[#697586]">{doc.category}</p>
                                </div>
                              </div>
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#697586]" />
                            </Link>
                          </li>
                        ))}
                        {results.matchedAgreements.map((agr) => (
                          <li key={agr.id}>
                            <Link
                              href={`/agreements#${agr.id}`}
                              onClick={handleClose}
                              className="group flex items-center justify-between gap-4 px-3.5 py-2.5 transition-colors hover:bg-[#F5F7FA]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1769E8]">
                                  <Scale className="h-3.5 w-3.5" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#172033] group-hover:text-[#1769E8]">
                                    {agr.title}
                                  </p>
                                  <p className="truncate text-xs text-[#697586]">{agr.category}</p>
                                </div>
                              </div>
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#697586]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {results.matchedBlogs.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-bold tracking-wider text-[#697586] uppercase">
                        Insights & Regulatory Guides
                      </p>
                      <ul className="divide-y divide-[#E6EAF0] rounded-xl border border-[#E6EAF0]">
                        {results.matchedBlogs.map((post) => (
                          <li key={post.id}>
                            <Link
                              href={`/blog/${post.id}/${post.slug}`}
                              onClick={handleClose}
                              className="group flex items-center justify-between gap-4 px-3.5 py-2.5 transition-colors hover:bg-[#F5F7FA]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1769E8]">
                                  <BookOpen className="h-3.5 w-3.5" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#172033] group-hover:text-[#1769E8]">
                                    {post.title}
                                  </p>
                                  <p className="truncate text-xs text-[#697586]">
                                    {post.category} · {post.readTime}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#697586]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#E6EAF0] bg-[#F5F7FA] px-5 py-3 text-xs text-[#697586]">
              <span>Need tailored legal or tax guidance?</span>
              <Link
                href="/contact"
                onClick={handleClose}
                className="font-semibold text-[#1769E8] hover:underline"
              >
                Speak with a Specialist
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
