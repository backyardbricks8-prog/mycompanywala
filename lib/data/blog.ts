export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Company Registration' | 'GST & Taxation' | 'ROC & Compliance' | 'Trademark & IP';
  publishedDate: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  relatedServiceSlug: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: '45',
    slug: 'gst-return-filing-status-and-compliance-guide',
    title: 'GST Return Filing Status: A Complete Guide for Businesses to Stay Compliant',
    category: 'GST & Taxation',
    publishedDate: 'March 2026',
    readTime: '5 min read',
    coverImage: '/images/insight_tax_compliance_1797173971506.jpg',
    excerpt:
      'How to track GSTR-1 and GSTR-3B filing statuses, verify ARN acknowledgements, and safeguard Input Tax Credit under GST regulations.',
    relatedServiceSlug: 'gst-registration-and-returns',
    sections: [
      {
        heading: 'Why Checking Your GST Return Filing Status Matters',
        paragraphs: [
          'Monitoring your GST return filing status is the foundational step to keeping your business compliant and ensuring uninterrupted Input Tax Credit (ITC) for your B2B customers.',
          'Under current GSTN rules, delayed GSTR-1 or GSTR-3B submissions trigger automatic late fees, interest under Section 50, and can block e-way bill generation if returns remain pending across consecutive periods.',
        ],
      },
      {
        heading: 'How to Verify Return Status on the GST Portal',
        paragraphs: [
          'Authorized signatories can inspect real-time return status either via authenticated portal login or the public Search Taxpayer tool using GSTIN:',
        ],
        bullets: [
          'Log in to gst.gov.in and navigate to Services → Returns → Track Return Status.',
          'Search by Return Filing Period or exact Application Reference Number (ARN).',
          'Confirm status transitions from "Submitted" to "Filed" (only "Filed" completes statutory compliance).',
          'Cross-check GSTR-2B auto-drafted statements monthly before offsetting output tax liability in GSTR-3B.',
        ],
      },
    ],
  },
  {
    id: '44',
    slug: 'how-to-register-private-limited-company-in-india',
    title: 'How to Register a Private Limited Company in India: Step-by-Step Guide',
    category: 'Company Registration',
    publishedDate: 'February 2026',
    readTime: '7 min read',
    coverImage: '/images/insight_incorporation_guide_1797173968743.jpg',
    excerpt:
      'A practical breakdown of SPICe+ incorporation, Digital Signature Certificates, MOA/AOA drafting, and post-incorporation formalities.',
    relatedServiceSlug: 'private-limited-company-registration',
    sections: [
      {
        heading: 'Choosing the Private Limited Structure',
        paragraphs: [
          'For founders building scalable startups or seeking external investment, a Private Limited Company remains the gold standard under the Companies Act, 2013.',
          'It separates personal promoter assets from corporate liabilities, supports ESOP pools, and allows equity allotment to angel and institutional investors.',
        ],
      },
      {
        heading: 'Four Stages of SPICe+ Incorporation',
        paragraphs: [
          'The Ministry of Corporate Affairs consolidates incorporation, DIN allotment, PAN, TAN, EPFO, ESIC, and bank account opening into the SPICe+ framework:',
        ],
        bullets: [
          'Obtain Class 3 Digital Signature Certificates (DSC) for all proposed subscribers and directors.',
          'Reserve a unique company name via SPICe+ Part A after screening MCA and Trademark Registry conflicts.',
          'Prepare e-MOA (INC-33), e-AOA (INC-34), DIR-2 consents, and registered office NOC.',
          'Receive Certificate of Incorporation (COI) and file INC-20A Commencement of Business within 180 days.',
        ],
      },
    ],
  },
  {
    id: '43',
    slug: 'tds-quarterly-return-due-date-and-filing-procedure',
    title: 'Complete Guide to TDS Quarterly Return Due Dates, Filing Process & Penalties',
    category: 'GST & Taxation',
    publishedDate: 'February 2026',
    readTime: '6 min read',
    coverImage: '/images/insight_tax_compliance_1797173971506.jpg',
    excerpt:
      'Stay ahead of Q1–Q4 TDS deposit and return schedules across Forms 24Q, 26Q, and 27Q while avoiding Section 234E late fees.',
    relatedServiceSlug: 'tds-return-filing',
    sections: [
      {
        heading: 'Statutory Quarterly Schedule',
        paragraphs: [
          'Every entity holding a TAN that deducts tax at source on salaries, professional fees, rent, or contractor payments must deposit tax by the 7th of the following month (April 30 for March deductions) and submit quarterly statements on TRACES.',
        ],
        bullets: [
          'Quarter 1 (April – June): Due on 31st July',
          'Quarter 2 (July – September): Due on 31st October',
          'Quarter 3 (October – December): Due on 31st January',
          'Quarter 4 (January – March): Due on 31st May',
        ],
      },
      {
        heading: 'Consequences of Non-Compliance',
        paragraphs: [
          'Delayed TDS return filing attracts a mandatory fee of ₹200 per day under Section 234E up to the total TDS amount, plus discretionary penalties under Section 271H and potential 30% expense disallowance under Section 40(a)(ia).',
        ],
      },
    ],
  },
  {
    id: '40',
    slug: 'annual-compliance-for-one-person-company',
    title: 'Annual Compliance for One Person Company: Complete ROC Checklist',
    category: 'ROC & Compliance',
    publishedDate: 'January 2026',
    readTime: '5 min read',
    coverImage: '/images/insight_trademark_ip_1797173969235.jpg',
    excerpt:
      'Understand mandatory OPC ROC filings including AOC-4, MGT-7A, DIR-3 KYC, and statutory audit deadlines.',
    relatedServiceSlug: 'opc-annual-compliance',
    sections: [
      {
        heading: 'OPC Compliance Simplified',
        paragraphs: [
          'While One Person Companies enjoy exemptions from holding Annual General Meetings (AGMs) and preparing cash flow statements under certain thresholds, annual ROC reporting remains compulsory.',
        ],
        bullets: [
          'Form AOC-4: Financial statements must be filed within 180 days from the close of the financial year.',
          'Form MGT-7A: Abridged Annual Return filed within 60 days from the deemed date of financial adoption.',
          'DIR-3 KYC: Mandatory annual director KYC verification before 30th September.',
          'Income Tax Return (ITR-6): Annual corporate tax return filing.',
        ],
      },
    ],
  },
  {
    id: '39',
    slug: 'annual-compliances-for-llp',
    title: 'Annual Compliances for LLP: Key Deadlines, Form 8, Form 11 & Penalties',
    category: 'ROC & Compliance',
    publishedDate: 'January 2026',
    readTime: '6 min read',
    coverImage: '/images/insight_incorporation_guide_1797173968743.jpg',
    excerpt:
      'An essential survival checklist for Limited Liability Partnerships covering Form 11, Form 8 Solvency Statements, and statutory audit thresholds.',
    relatedServiceSlug: 'llp-annual-compliance',
    sections: [
      {
        heading: 'Mandatory Annual LLP Filings',
        paragraphs: [
          'Under the LLP Act, 2008, every registered LLP—active or inactive—must file two principal ROC statements every financial year alongside Income Tax Form ITR-5.',
        ],
        bullets: [
          'Form 11 (Annual Return): Due within 60 days of financial year close (30th May).',
          'Form 8 (Statement of Account & Solvency): Due within 30 days from expiry of 6 months of FY close (30th October).',
          'DIR-3 KYC: Compulsory for all Designated Partners holding a DPIN.',
        ],
      },
    ],
  },
  {
    id: '7',
    slug: 'is-digital-signatures-certificates-are-mandatory-in-case-of-company-registration',
    title: 'Is Digital Signature Certificate (DSC) Mandatory in Case of Company Registration?',
    category: 'Company Registration',
    publishedDate: 'Archive Guide',
    readTime: '4 min read',
    coverImage: '/images/insight_trademark_ip_1797173969235.jpg',
    excerpt:
      'Why Class 3 Digital Signature Certificates are legally indispensable under the Companies Act, 2013 for SPICe+, e-MOA, and ROC filings.',
    relatedServiceSlug: 'private-limited-company-registration',
    sections: [
      {
        heading: 'Legal Mandate Under the Companies Act, 2013',
        paragraphs: [
          'Every e-Form and statutory return prescribed under the Companies Act, 2013 must be authenticated electronically with the Digital Signature Certificate of a director, manager, or authorized professional.',
          'Accordingly, obtaining valid Class 3 DSCs for all subscribers and directors is the very first prerequisite before submitting SPICe+ incorporation filings on the MCA portal.',
        ],
      },
    ],
  },
  {
    id: '8',
    slug: 'what-are-the-liabilities-on-members-for-having-below-minimum-members-strength',
    title: 'Liabilities on Members for Having Below Minimum Members’ Strength',
    category: 'ROC & Compliance',
    publishedDate: 'Archive Guide',
    readTime: '4 min read',
    coverImage: '/images/insight_incorporation_guide_1797173968743.jpg',
    excerpt:
      'Understanding Section 3A of the Companies Act regarding personal member liability when statutory minimum membership drops below threshold.',
    relatedServiceSlug: 'annual-compliance-private-limited',
    sections: [
      {
        heading: 'Section 3A Liability Explained',
        paragraphs: [
          'Inserted via the Companies (Amendment) Act, 2017 (effective 9 February 2018), Section 3A imposes severable personal liability on continuing members if a company operates for more than six months with fewer than the statutory minimum number of members (2 for Private Limited, 7 for Public Limited).',
          'Remaining members who are cognizant of this shortfall become severally liable for all company debts contracted after those six months.',
        ],
      },
    ],
  },
  {
    id: '38',
    slug: 'how-much-times-involved-in-strike-of-company-name-from-the-register-of-companies',
    title: 'Procedure & Timelines for Striking Off a Company Name (Form STK-2)',
    category: 'ROC & Compliance',
    publishedDate: 'Archive Guide',
    readTime: '5 min read',
    coverImage: '/images/insight_trademark_ip_1797173969235.jpg',
    excerpt:
      'Key checklists, Board approvals, Form STK-2 documentation, and expected ROC timelines for closing an inactive company.',
    relatedServiceSlug: 'company-and-opc-closure',
    sections: [
      {
        heading: 'Checklist Before Filing STK-2',
        paragraphs: [
          'Before applying for voluntary strike-off under Section 248, a company must settle all liabilities, obtain a zero-balance bank closure confirmation, clear overdue AOC-4/MGT-7 filings, and obtain a Statement of Accounts certified by a Chartered Accountant.',
        ],
        bullets: [
          'Special Resolution or consent of 75% of members in terms of paid-up share capital.',
          'Indemnity Bond in Form STK-3 and Affidavit in Form STK-4 by every director.',
          'Official Gazette publication notice (30-day objection window) before final dissolution order.',
        ],
      },
    ],
  },
];

export function getBlogByIdAndSlug(id: string, slug?: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.id === id && (!slug || a.slug === slug));
}
