import type { Metadata } from 'next';
import { SITE_INFO } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description:
    'Refund and cancellation policy for government filing fees and professional consultancy charges at MyCompanyWala.',
};

export default function RefundPolicyPage() {
  return (
    <div>
      <section className="bg-[#101828] py-14 text-[#FFFFFF]">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3478F6] uppercase">
            Legal & Governance
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
            Refund Policy
          </h1>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-7 sm:p-10 space-y-6 text-[15px] leading-relaxed text-[#172033]/90 shadow-[0_6px_24px_rgba(16,24,40,0.04)]">
            <p>
              {SITE_INFO.legalEntity} maintains a transparent refund policy aligned with statutory
              government fee disbursements and professional work initiated on your assignment.
            </p>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">
                1. Non-Refundable Government & Third-Party Fees
              </h2>
              <p className="mt-2 text-[#697586]">
                Once government challans, stamp duties, DSC token charges, or statutory portal fees
                (such as MCA, IP India, GST, or FSSAI payments) have been remitted on the client’s
                behalf, those amounts are strictly non-refundable.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">
                2. Cancellation Prior to Filing
              </h2>
              <p className="mt-2 text-[#697586]">
                If a client requests cancellation before substantive drafting, name reservation, or
                portal submission has commenced, unearned professional fees may be considered for
                credit or partial refund after deducting administrative and consultation costs.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#101828]">3. Requesting Review</h2>
              <p className="mt-2 text-[#697586]">
                To request a billing review, email{' '}
                <a href={SITE_INFO.emailHref} className="font-semibold text-[#1769E8] hover:underline">
                  {SITE_INFO.email}
                </a>{' '}
                with your engagement details or call {SITE_INFO.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
