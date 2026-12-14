import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  async rewrites() {
    return [
      { source: '/index.php', destination: '/' },
      { source: '/about.php', destination: '/about' },
      { source: '/contact.php', destination: '/contact' },
      { source: '/services.php', destination: '/services' },
      { source: '/all-posts.php', destination: '/blog' },
      { source: '/all-legal-docs.php', destination: '/legal-documents' },
      { source: '/terms.php', destination: '/terms' },
      { source: '/privacy-policy.php', destination: '/privacy-policy' },
      { source: '/refund-policy.php', destination: '/refund-policy' },
      { source: '/private-limited-company-registration.php', destination: '/services/private-limited-company-registration' },
      { source: '/limited-liability-partnership-reg.php', destination: '/services/limited-liability-partnership-registration' },
      { source: '/one-person-company-registration.php', destination: '/services/one-person-company-registration' },
      { source: '/pblc.php', destination: '/services/public-limited-company-registration' },
      { source: '/nc.php', destination: '/services/nidhi-and-section-8-company-registration' },
      { source: '/sp.php', destination: '/services/sole-proprietorship-registration' },
      { source: '/partnership.php', destination: '/services/partnership-firm-registration' },
      { source: '/GST.php', destination: '/services/gst-registration-and-returns' },
      { source: '/trademark-registration.php', destination: '/services/trademark-registration' },
      { source: '/trademark-objection.php', destination: '/services/trademark-objection' },
      { source: '/trademark-renewal.php', destination: '/services/trademark-renewal' },
      { source: '/trademark-opposition-cases.php', destination: '/services/trademark-opposition' },
      { source: '/income-tax-return.php', destination: '/services/income-tax-return-filing' },
      { source: '/tds-return.php', destination: '/services/tds-return-filing' },
      { source: '/Annual.php', destination: '/services/annual-compliance-private-limited' },
      { source: '/llp-annual-compliances.php', destination: '/services/llp-annual-compliance' },
      { source: '/roc-annual-filing.php', destination: '/services/roc-annual-filing' },
      { source: '/annual-compliances-for-one-person-company.php', destination: '/services/opc-annual-compliance' },
      { source: '/xbrl.php', destination: '/services/xbrl-filings' },
      { source: '/fssai-registration.php', destination: '/services/fssai-registration' },
      { source: '/import-export-registration.php', destination: '/services/import-export-code-registration' },
      { source: '/esi.php', destination: '/services/esi-registration' },
      { source: '/pf.php', destination: '/services/provident-fund-registration' },
      { source: '/conversion-of-private-limited-to-public-limited.php', destination: '/services/private-limited-to-public-limited' },
      { source: '/company-name-change.php', destination: '/services/company-name-change' },
      { source: '/change-address-of-company.php', destination: '/services/change-registered-office-address' },
      { source: '/increase-authorised-share-capital.php', destination: '/services/increase-authorised-share-capital' },
      { source: '/appointment-resignation-of-directors-by-board.php', destination: '/services/appointment-and-resignation-of-directors' },
      { source: '/one-person-company-colsure.php', destination: '/services/company-and-opc-closure' },
      { source: '/legal-notice-for-dues-recovery.php', destination: '/legal-documents' },
      { source: '/cheque-bounce-notice-format.php', destination: '/legal-documents' },
      { source: '/breach-of-contract-notice-format.php', destination: '/legal-documents' },
      { source: '/security-deposit-refund-legal-notice.php', destination: '/legal-documents' },
      { source: '/delay-of-possession-legal-notice.php', destination: '/legal-documents' },
      { source: '/moa-aoa-formats.php', destination: '/legal-documents' },
      { source: '/roc-forms.php', destination: '/legal-documents' },
      { source: '/trademark-forms.php', destination: '/legal-documents' },
      { source: '/noc.php', destination: '/legal-documents' },
      { source: '/auditor-consent-certificate.php', destination: '/legal-documents' },
      { source: '/appointment-letter-format.php', destination: '/legal-documents' },
      { source: '/trade-license-affidavit.php', destination: '/legal-documents' },
      { source: '/llp-agreement.php', destination: '/agreements' },
      { source: '/partnership-deed.php', destination: '/agreements' },
      { source: '/rent-lease-agreement.php', destination: '/agreements' },
      { source: '/loan-agreement-with-bank-application.php', destination: '/agreements' },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
