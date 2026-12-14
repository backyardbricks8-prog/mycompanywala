import type { Metadata } from 'next';
import { SITE_INFO } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy of MyCompanyWala detailing personal data collection, document confidentiality, cookie usage, and contact procedures.',
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <section className="bg-[#101828] py-14 text-[#FFFFFF]">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            Legal & Governance
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7 sm:p-10 space-y-6 text-[15px] leading-relaxed text-[#172033]/90 shadow-[0_6px_24px_rgba(16,24,40,0.04)]">
            <p>
              {SITE_INFO.legalEntity} (&ldquo;MyCompanyWala&rdquo;) is committed to protecting the
              confidentiality of information shared by entrepreneurs, corporate directors, and
              visitors across our website and advisory channels.
            </p>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">1. Information Collected</h2>
              <p className="mt-2 text-[#697586]">
                We collect contact and identification details submitted voluntarily through enquiry
                portals and service onboarding—including full name, phone number, email address,
                service requirements, and statutory KYC documents strictly necessary to file
                applications with government authorities.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">2. Purpose & Use of Data</h2>
              <p className="mt-2 text-[#697586]">
                Submitted details are used solely to process requested registrations, tax returns,
                trademark filings, and legal documentation, provide client support, and communicate
                filing updates. Promoter KYC and financial records are handled confidentially and are
                never sold to third-party marketers.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">3. Cookies & Analytics</h2>
              <p className="mt-2 text-[#697586]">
                Our site may use standard session cookies and passive analytics to preserve
                navigation preferences and understand service demand. Visitors may control or
                disable cookies directly via their browser settings.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">4. Privacy Enquiries</h2>
              <p className="mt-2 text-[#697586]">
                For questions regarding data handling or correction requests, write to{' '}
                <a href={SITE_INFO.emailHref} className="font-semibold text-[#1769E8] hover:underline">
                  {SITE_INFO.email}
                </a>{' '}
                or call {SITE_INFO.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
