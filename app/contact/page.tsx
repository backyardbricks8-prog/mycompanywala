import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ContactPageClient from '@/components/ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact MyCompanyWala at +91 7703833927 or info@mycompanywala.com. Visit our Pratap Nagar, New Delhi head office or Janakpuri & Faridabad branches.',
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#F5F7FA]" />}>
      <ContactPageClient />
    </Suspense>
  );
}
