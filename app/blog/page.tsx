import type { Metadata } from 'next';
import BlogCatalogClient from '@/components/BlogCatalogClient';

export const metadata: Metadata = {
  title: 'Insights, Tax Updates & Incorporation Guides',
  description:
    'Read MyCompanyWala articles and statutory guides on Private Limited registration, GST return filing, TDS quarterly deadlines, OPC/LLP ROC compliance, and DSC.',
};

export default function BlogPage() {
  return <BlogCatalogClient />;
}
