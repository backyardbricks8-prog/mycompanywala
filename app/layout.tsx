import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { SITE_INFO } from '@/lib/data/site';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

function resolveMetadataBase(): URL {
  const raw =
    process.env.APP_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'https://www.mycompanywala.com');
  try {
    return new URL(raw);
  } catch {
    return new URL('https://www.mycompanywala.com');
  }
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: 'MyCompanyWala | Company Registration, GST, Tax & Trademark Services',
    template: '%s | MyCompanyWala',
  },
  description:
    'Your business deserves better support. From company registration to GST returns, taxation, trademark protection, and compliance—get expert assistance across India.',
  keywords: [
    'Company Registration India',
    'Private Limited Company Registration',
    'Trademark Registration',
    'GST Registration and Returns',
    'Annual ROC Compliance',
    'LLP Registration',
    'MyCompanyWala',
  ],
  openGraph: {
    title: 'MyCompanyWala | Your Business Deserves Better Support.',
    description:
      'From company registration to taxation and compliance, get expert assistance for every stage of your business.',
    type: 'website',
    siteName: 'MyCompanyWala',
    images: ['/images/hero_modern_consultancy_1797174835914.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyCompanyWala | Company Registration, GST & Compliance Advisory',
    description:
      'From company registration to taxation and compliance, get expert assistance for every stage of your business.',
    images: ['/images/hero_modern_consultancy_1797174835914.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_INFO.legalEntity,
    alternateName: SITE_INFO.brandName,
    url: 'https://www.mycompanywala.com',
    telephone: SITE_INFO.phoneDisplay,
    email: SITE_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Office No. 4, Street No. 3, Pratap Nagar',
      addressLocality: 'New Delhi',
      postalCode: '110007',
      addressCountry: 'IN',
    },
    areaServed: 'IN',
    sameAs: [
      SITE_INFO.social.facebook,
      SITE_INFO.social.twitter,
      SITE_INFO.social.instagram,
      SITE_INFO.social.youtube,
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#172033] font-sans"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
