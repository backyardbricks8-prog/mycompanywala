'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_INFO } from '@/lib/data/site';
import SearchDialog from '@/components/SearchDialog';

interface DropdownGroup {
  heading: string;
  links: { label: string; href: string }[];
}

const SERVICES_MENU_GROUPS: DropdownGroup[] = [
  {
    heading: 'Start Business',
    links: [
      { label: 'Private Limited Company', href: '/services/private-limited-company-registration' },
      { label: 'Limited Liability Partnership (LLP)', href: '/services/limited-liability-partnership-registration' },
      { label: 'One Person Company (OPC)', href: '/services/one-person-company-registration' },
      { label: 'Public Limited & Section 8', href: '/services/nidhi-and-section-8-company-registration' },
      { label: 'Sole Proprietorship & Partnership', href: '/services/sole-proprietorship-registration' },
    ],
  },
  {
    heading: 'Tax, GST & Licenses',
    links: [
      { label: 'GST Registration & Returns', href: '/services/gst-registration-and-returns' },
      { label: 'Income Tax Return (ITR)', href: '/services/income-tax-return-filing' },
      { label: 'Quarterly TDS Returns', href: '/services/tds-return-filing' },
      { label: 'FSSAI Food License', href: '/services/fssai-registration' },
      { label: 'Import Export Code (IEC)', href: '/services/import-export-code-registration' },
    ],
  },
  {
    heading: 'Compliance & Changes',
    links: [
      { label: 'Annual Compliance (Pvt Ltd / OPC / LLP)', href: '/services/annual-compliance-private-limited' },
      { label: 'ROC Annual & XBRL Filings', href: '/services/roc-annual-filing' },
      { label: 'Business Conversion', href: '/services/private-limited-to-public-limited' },
      { label: 'Company Name, Address & Capital Changes', href: '/services/company-name-change' },
      { label: 'ESI & Provident Fund Setup', href: '/services/esi-registration' },
    ],
  },
  {
    heading: 'Trademark, Legal & Insights',
    links: [
      { label: 'Trademark Registration & Objections', href: '/services/trademark-registration' },
      { label: 'Legal Documents & Notices', href: '/legal-documents' },
      { label: 'Business Agreements & Deeds', href: '/agreements' },
      { label: 'About MyCompanyWala', href: '/about' },
      { label: 'Tax & Compliance Guides (Blog)', href: '/blog' },
    ],
  },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setServicesOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
      active ? 'text-[#1769E8]' : 'text-[#172033] hover:text-[#1769E8]'
    }`;

  return (
    <>
      <header
        onMouseLeave={() => setServicesOpen(false)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setServicesOpen(false);
          }
        }}
        className={`sticky top-0 z-40 border-b border-[#E6EAF0] bg-[#FFFFFF] transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_4px_20px_rgba(16,24,40,0.06)]' : ''
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-10">
          {/* Zone 1: Brand Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1769E8] text-[#FFFFFF]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-[#101828] sm:text-xl">
              MyCompany<span className="text-[#1769E8]">Wala</span>
            </span>
          </Link>

          {/* Zone 2: Horizontal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            <Link href="/" className={navLinkClass(pathname === '/')}>
              Home
            </Link>

            <div
              onMouseEnter={() => setServicesOpen(true)}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                onFocus={() => setServicesOpen(true)}
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                className={`inline-flex items-center gap-1 py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  servicesOpen || pathname === '/services'
                    ? 'text-[#1769E8]'
                    : 'text-[#172033] hover:text-[#1769E8]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180 text-[#1769E8]' : 'text-[#697586]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <Link
              href="/services/private-limited-company-registration"
              className={navLinkClass(
                pathname.includes('company-registration') ||
                  pathname.includes('limited-liability') ||
                  pathname.includes('one-person')
              )}
            >
              Company Registration
            </Link>

            <Link
              href="/services/income-tax-return-filing"
              className={navLinkClass(pathname.includes('income-tax') || pathname.includes('tds'))}
            >
              Taxation
            </Link>

            <Link
              href="/services/gst-registration-and-returns"
              className={navLinkClass(pathname.includes('gst'))}
            >
              GST
            </Link>

            <Link
              href="/services/trademark-registration"
              className={navLinkClass(pathname.includes('trademark'))}
            >
              Trademark
            </Link>

            <Link href="/contact" className={navLinkClass(pathname.startsWith('/contact'))}>
              Contact
            </Link>
          </nav>

          {/* Zone 3: Search + Get Started Button + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search services and legal guides"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6EAF0] bg-[#F5F7FA] text-[#172033] transition-colors hover:border-[#1769E8] hover:bg-[#EAF2FF] hover:text-[#1769E8]"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/contact"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1769E8] px-5 text-xs font-semibold text-[#FFFFFF] shadow-[0_6px_18px_rgba(23,105,232,0.22)] transition-all hover:bg-[#3478F6] whitespace-nowrap shrink-0 sm:text-[13px]"
            >
              <span>Get Started</span>
              <ArrowRight className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6EAF0] bg-[#FFFFFF] text-[#172033] xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Animated Services Dropdown */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="hidden xl:block absolute right-0 left-0 border-t border-b border-[#E6EAF0] bg-[#FFFFFF] shadow-[0_20px_48px_rgba(16,24,40,0.1)]"
            >
              <div className="mx-auto max-w-[1360px] px-10 py-8">
                <div className="grid grid-cols-4 gap-8">
                  {SERVICES_MENU_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="mb-3 border-b border-[#E6EAF0] pb-2 text-xs font-bold tracking-wide text-[#1769E8] uppercase">
                        {group.heading}
                      </p>
                      <ul className="space-y-2">
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={() => setServicesOpen(false)}
                              className="block rounded-lg px-2 py-1 text-sm text-[#172033] transition-colors hover:bg-[#EAF2FF]/70 hover:text-[#1769E8]"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#E6EAF0] pt-4 text-xs text-[#697586]">
                  <span>
                    Advisory Helpline: <strong className="text-[#172033] tabular-nums">{SITE_INFO.phoneDisplay}</strong> · {SITE_INFO.email}
                  </span>
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1769E8] hover:underline"
                  >
                    <span>Browse All Services Directory</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Responsive Mobile Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden max-h-[80vh] overflow-y-auto border-t border-[#E6EAF0] bg-[#FFFFFF] px-4 py-4 shadow-lg"
            >
              <nav aria-label="Mobile navigation" className="divide-y divide-[#E6EAF0]">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-semibold text-[#172033]"
                >
                  Home
                </Link>

                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className="flex w-full items-center justify-between py-2.5 text-left text-sm font-semibold text-[#172033]"
                  >
                    <span>All Services & Resources</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#697586] transition-transform ${
                        mobileServicesOpen ? 'rotate-180 text-[#1769E8]' : ''
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="space-y-4 pb-3 pl-2">
                      {SERVICES_MENU_GROUPS.map((group) => (
                        <div key={group.heading}>
                          <p className="mb-1.5 text-[11px] font-bold tracking-wide text-[#1769E8] uppercase">
                            {group.heading}
                          </p>
                          <ul className="space-y-1">
                            {group.links.map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-lg px-2 py-1.5 text-sm text-[#697586] hover:bg-[#F5F7FA] hover:text-[#1769E8]"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/services/private-limited-company-registration"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[#172033]"
                >
                  Company Registration
                </Link>
                <Link
                  href="/services/income-tax-return-filing"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[#172033]"
                >
                  Taxation
                </Link>
                <Link
                  href="/services/gst-registration-and-returns"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[#172033]"
                >
                  GST
                </Link>
                <Link
                  href="/services/trademark-registration"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[#172033]"
                >
                  Trademark
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[#172033]"
                >
                  Contact
                </Link>
              </nav>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F7FA] px-4 py-3 text-xs text-[#697586]">
                <a href={SITE_INFO.phoneHref} className="font-medium tabular-nums hover:text-[#1769E8]">
                  {SITE_INFO.phoneDisplay}
                </a>
                <a href={SITE_INFO.emailHref} className="font-medium hover:text-[#1769E8]">
                  {SITE_INFO.email}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
