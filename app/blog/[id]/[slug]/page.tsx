import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { BLOG_ARTICLES, getBlogByIdAndSlug } from '@/lib/data/blog';
import { getServiceBySlug } from '@/lib/data/services';
import EnquiryForm from '@/components/EnquiryForm';

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({
    id: post.id,
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string; slug: string }>;
}): Promise<Metadata> {
  const { id, slug } = await params;
  const article = getBlogByIdAndSlug(id, slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      images: [article.coverImage],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string; slug: string }>;
}) {
  const { id, slug } = await params;
  const article = getBlogByIdAndSlug(id, slug);
  if (!article) {
    notFound();
  }

  const relatedService = getServiceBySlug(article.relatedServiceSlug);
  const morePosts = BLOG_ARTICLES.filter((p) => p.id !== article.id).slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden bg-[#101828] py-14 text-[#FFFFFF] lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1769E8]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#DCEAFF] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Insights</span>
          </Link>

          <div className="mt-6 flex items-center gap-2 text-xs text-[#FFFFFF]/70">
            <span className="font-semibold text-[#3478F6]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1
            className="mt-4 text-3xl font-bold leading-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {article.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FFFFFF]/80">
            {article.excerpt}
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <article className="lg:col-span-8 space-y-8">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[#E6EAF0] bg-[#FFFFFF]">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7 sm:p-10 space-y-8 shadow-[0_6px_24px_rgba(16,24,40,0.04)]">
                {article.sections.map((section) => (
                  <div key={section.heading} className="space-y-4">
                    <h2 className="text-2xl font-bold text-[#101828]">{section.heading}</h2>
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-[15.5px] leading-relaxed text-[#172033]/90">
                        {p}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2.5 border-t border-[#E6EAF0] pt-4">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-[#172033]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1769E8]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {relatedService && (
                  <div className="rounded-2xl border border-[#DCEAFF] bg-[#EAF2FF]/60 p-6">
                    <p className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                      Related Service
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-[#101828]">
                      {relatedService.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#697586]">{relatedService.summary}</p>
                    <Link
                      href={`/services/${relatedService.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1769E8] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#3478F6]"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </article>

            <aside className="lg:col-span-4 space-y-8">
              <div>
                <h2 className="mb-4 text-2xl font-bold text-[#101828]">Speak With an Advisor</h2>
                <EnquiryForm
                  defaultService={relatedService ? relatedService.title : undefined}
                  compact
                />
              </div>

              <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-6">
                <h3 className="text-xs font-bold tracking-wider text-[#1769E8] uppercase">
                  More Regulatory Guides
                </h3>
                <ul className="mt-4 divide-y divide-[#E6EAF0]">
                  {morePosts.map((p) => (
                    <li key={p.id} className="py-3.5">
                      <Link
                        href={`/blog/${p.id}/${p.slug}`}
                        className="block text-sm font-semibold text-[#172033] hover:text-[#1769E8]"
                      >
                        {p.title}
                      </Link>
                      <span className="mt-1 block text-xs text-[#697586]">
                        {p.category} · {p.readTime}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
