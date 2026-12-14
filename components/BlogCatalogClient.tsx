'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { BLOG_ARTICLES, BlogArticle } from '@/lib/data/blog';

const BLOG_CATEGORIES: ('All' | BlogArticle['category'])[] = [
  'All',
  'Company Registration',
  'GST & Taxation',
  'ROC & Compliance',
  'Trademark & IP',
];

export default function BlogCatalogClient() {
  const [category, setCategory] = useState<'All' | BlogArticle['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((post) => {
      if (category !== 'All' && post.category !== category) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div>
      <section className="relative overflow-hidden bg-[#101828] py-16 text-[#FFFFFF] lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1769E8]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            Knowledge Center
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-5xl">
            Tax Updates, GST Guides & Corporate Compliance Briefs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/75">
            Practical regulatory guides prepared by MyCompanyWala covering Company Incorporation,
            GST return compliance, TDS deadlines, and ROC statutory checklists.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E6EAF0] bg-[#FFFFFF] py-5">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => (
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
              placeholder="Search articles, GST, ROC, DSC..."
              aria-label="Search blog articles"
              className="w-full rounded-full border border-[#E6EAF0] bg-[#F5F7FA] py-2.5 pr-4 pl-10 text-sm text-[#172033] focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          {filtered.length === 0 ? (
            <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-12 text-center">
              <p className="text-xl font-bold text-[#101828]">No matching articles found</p>
              <p className="mt-2 text-sm text-[#697586]">
                Try another keyword or reset the category filter to browse all compliance guides.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-5 rounded-full bg-[#1769E8] px-6 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] shadow-[0_6px_24px_rgba(16,24,40,0.04)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(23,105,232,0.1)]"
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
                      <h2 className="mt-3 text-lg font-bold leading-snug text-[#172033] group-hover:text-[#1769E8] transition-colors">
                        <Link href={`/blog/${post.id}/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#697586]">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="border-t border-[#E6EAF0] px-6 py-4">
                    <Link
                      href={`/blog/${post.id}/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769E8] hover:underline"
                    >
                      <span>Read Full Guide</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
