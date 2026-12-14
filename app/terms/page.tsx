import type { Metadata } from 'next';
import { SITE_INFO } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing professional consultancy, statutory filings, government approvals, and client responsibilities at MyCompanyWala.',
};

export default function TermsPage() {
  return (
    <div>
      <section className="bg-[#101828] py-14 text-[#FFFFFF]">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            Legal & Governance
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
            Terms & Conditions
          </h1>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7 sm:p-10 space-y-6 text-[15px] leading-relaxed text-[#172033]/90 shadow-[0_6px_24px_rgba(16,24,40,0.04)]">
            <p>
              By accessing MyCompanyWala.com or engaging {SITE_INFO.legalEntity} for registration,
              taxation, intellectual property, or compliance services, you agree to the following
              terms of service.
            </p>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">
                1. Advisory & Facilitation Role
              </h2>
              <p className="mt-2 text-[#697586]">
                MyCompanyWala acts as a professional consultant and filing facilitator across
                portals such as the Ministry of Corporate Affairs (MCA), GSTN, Income Tax
                Department, IP India, DGFT, and FSSAI. Final statutory approvals, name clearances,
                and certificate issuance remain subject to verification by the respective government
                authorities.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">
                2. Accuracy of Client Information
              </h2>
              <p className="mt-2 text-[#697586]">
                Clients are responsible for ensuring the authenticity, completeness, and timeliness
                of KYC records, financial statements, and declarations provided for statutory filing.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">
                3. Timelines & Government Dependencies
              </h2>
              <p className="mt-2 text-[#697586]">
                Estimated turnaround windows represent ordinary processing cycles under normal
                portal availability and timely document submission, and do not guarantee government
                examination timelines or discretionary approvals.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">4. Jurisdiction & Contact</h2>
              <p className="mt-2 text-[#697586]">
                All engagements are subject to the laws of India and the jurisdiction of courts in
                New Delhi. Contact{' '}
                <a href={SITE_INFO.emailHref} className="font-semibold text-[#1769E8] hover:underline">
                  {SITE_INFO.email}
                </a>{' '}
                for formal correspondence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
