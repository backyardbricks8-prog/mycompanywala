import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ServicesCatalogClient from '@/components/ServicesCatalogClient';

export const metadata: Metadata = {
  title: 'All Business Registration, Tax & Compliance Services',
  description:
    'Explore Private Limited, LLP, OPC, GST Registration, Trademark Filing, Annual ROC Compliance, FSSAI, IEC, and Legal Documentation services by MyCompanyWala.',
};

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#F5F7FA]" />}>
      <ServicesCatalogClient />
    </Suspense>
  );
}
