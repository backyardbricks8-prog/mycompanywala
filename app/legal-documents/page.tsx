import type { Metadata } from 'next';
import LegalDocumentsClient from '@/components/LegalDocumentsClient';

export const metadata: Metadata = {
  title: 'Legal Documents, Notices & Corporate Forms',
  description:
    'Browse MyCompanyWala legal document formats: Legal Notices, Section 138 Cheque Bounce notices, MOA/AOA templates, ROC forms, NOCs, and affidavits.',
};

export default function LegalDocumentsPage() {
  return <LegalDocumentsClient />;
}
