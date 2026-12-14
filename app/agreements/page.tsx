import type { Metadata } from 'next';
import AgreementsClient from '@/components/AgreementsClient';

export const metadata: Metadata = {
  title: 'Agreements & Commercial Deeds',
  description:
    'Draft LLP Agreements, Partnership Deeds, Commercial Rent/Lease Agreements, Founders’ Agreements, Loan Contracts, and NDAs with MyCompanyWala.',
};

export default function AgreementsPage() {
  return <AgreementsClient />;
}
