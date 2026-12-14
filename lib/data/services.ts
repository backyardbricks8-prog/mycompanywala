export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  group: 'incorporation' | 'tax' | 'trademark' | 'compliance' | 'licenses';
  description: string;
  primarySlug: string;
  highlights: string[];
}

export interface ServiceItem {
  slug: string;
  legacyPhpPath?: string;
  title: string;
  shortTitle: string;
  categoryId: string;
  categoryTitle: string;
  statutoryAuthority: string;
  typicalTimeline: string;
  summary: string;
  overview: string[];
  applicability: string[];
  documentsRequired: string[];
  processSteps: { title: string; detail: string }[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'company-registration',
    index: '01',
    title: 'Company Registration',
    shortTitle: 'Company Registration',
    group: 'incorporation',
    description:
      'End-to-end business entity incorporation across Private Limited, LLP, One Person Company, Public Limited, Section 8, Partnership, and Sole Proprietorship structures.',
    primarySlug: 'private-limited-company-registration',
    highlights: [
      'Private Limited Company',
      'Limited Liability Partnership (LLP)',
      'One Person Company (OPC)',
      'Section 8 & Nidhi Company',
    ],
  },
  {
    id: 'gst-registration-and-returns',
    index: '02',
    title: 'GST Registration and Returns',
    shortTitle: 'GST & Indirect Tax',
    group: 'tax',
    description:
      'Seamless GSTIN registration, monthly and quarterly GSTR-1 / GSTR-3B return filings, input tax credit reconciliation, and annual GST compliance.',
    primarySlug: 'gst-registration-and-returns',
    highlights: [
      'New GSTIN Registration',
      'GSTR-1 & GSTR-3B Filings',
      'GST Annual Return (GSTR-9)',
      'GST LUT & Amendments',
    ],
  },
  {
    id: 'trademark-registration',
    index: '03',
    title: 'Trademark Registration',
    shortTitle: 'Trademark & IP',
    group: 'trademark',
    description:
      'Comprehensive brand protection covering trademark availability search, Form TM-A filing, examination report replies, opposition defense, hearings, and renewals.',
    primarySlug: 'trademark-registration',
    highlights: [
      'Trademark Filing (TM-A)',
      'Objection & Hearing Defense',
      'Opposition & Assignment',
      'Renewal & Copyright Filing',
    ],
  },
  {
    id: 'income-tax-and-tds',
    index: '04',
    title: 'Income Tax and TDS',
    shortTitle: 'Income Tax & TDS',
    group: 'tax',
    description:
      'Corporate and individual Income Tax Return filings, quarterly TDS return preparation (24Q, 26Q, 27Q), Section 12A/80G registrations, and tax advisory.',
    primarySlug: 'income-tax-return-filing',
    highlights: [
      'Corporate & Individual ITR',
      'Quarterly TDS Returns',
      'Section 12A & 80G Setup',
      'Tax Audit Assistance',
    ],
  },
  {
    id: 'annual-compliance',
    index: '05',
    title: 'Annual Compliance',
    shortTitle: 'Annual Compliance',
    group: 'compliance',
    description:
      'Mandatory statutory filings with the Registrar of Companies (ROC) for Private Limited, OPC, LLP, Section 8, and Producer Companies including XBRL reporting.',
    primarySlug: 'annual-compliance-private-limited',
    highlights: [
      'Pvt Ltd AOC-4 & MGT-7',
      'LLP Form 8 & Form 11',
      'OPC & Section 8 Filings',
      'XBRL & Revival of Company',
    ],
  },
  {
    id: 'fssai-registration',
    index: '06',
    title: 'FSSAI Registration',
    shortTitle: 'FSSAI Food License',
    group: 'licenses',
    description:
      'Basic FSSAI registration, State FSSAI license, Central FSSAI license, and annual food business return compliance for manufacturers, cloud kitchens, and traders.',
    primarySlug: 'fssai-registration',
    highlights: [
      'Basic FSSAI Registration',
      'State FSSAI License',
      'Central FSSAI License',
      'FSSAI Annual Return',
    ],
  },
  {
    id: 'import-export-code',
    index: '07',
    title: 'Import Export Code',
    shortTitle: 'Import Export Code',
    group: 'licenses',
    description:
      'DGFT Import Export Code (IEC) registration and modification enabling Indian enterprises to engage in cross-border merchandise or service trade.',
    primarySlug: 'import-export-code-registration',
    highlights: [
      'New DGFT IEC Application',
      'IEC Profile Modification',
      'Annual IEC Confirmation',
      'Export Documentation Advisory',
    ],
  },
  {
    id: 'business-conversion',
    index: '08',
    title: 'Business Conversion',
    shortTitle: 'Business Conversion',
    group: 'compliance',
    description:
      'Structured entity restructuring from Proprietorship or Partnership to Pvt Ltd / LLP, OPC to Pvt Ltd, or Private Limited to Public Limited without operational disruption.',
    primarySlug: 'private-limited-to-public-limited',
    highlights: [
      'Pvt Ltd to Public Ltd',
      'OPC to Private Limited',
      'Proprietorship to Pvt Ltd',
      'Partnership to LLP / Pvt Ltd',
    ],
  },
  {
    id: 'company-changes',
    index: '09',
    title: 'Company Changes',
    shortTitle: 'Company Changes',
    group: 'compliance',
    description:
      'MCA filings for company name changes, registered office shifting, authorised capital increases, object clause amendments, director updates, and compliant closures.',
    primarySlug: 'company-name-change',
    highlights: [
      'Company Name Change',
      'Registered Office Shifting',
      'Authorised Capital Increase',
      'Director Changes & Closure',
    ],
  },
  {
    id: 'legal-documentation',
    index: '10',
    title: 'Legal Documentation',
    shortTitle: 'Legal & Statutory',
    group: 'licenses',
    description:
      'Drafting of MOA/AOA, commercial agreements, legal notices, affidavits, alongside ESI, PF, Shop & Establishment, Trade License, and RERA registrations.',
    primarySlug: 'esi-registration',
    highlights: [
      'ESI & Provident Fund Setup',
      'Shop & Establishment Act',
      'MOA / AOA & Legal Notices',
      'Commercial Agreements & Deeds',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'private-limited-company-registration',
    legacyPhpPath: '/private-limited-company-registration.php',
    title: 'Private Limited Company Registration',
    shortTitle: 'Private Limited Company',
    categoryId: 'company-registration',
    categoryTitle: 'Company Registration',
    statutoryAuthority: 'Ministry of Corporate Affairs (MCA)',
    typicalTimeline: '7 – 10 Working Days',
    summary:
      'Incorporate India’s preferred corporate entity structure with limited liability protection, perpetual succession, and equity fundraising readiness.',
    overview: [
      'A Private Limited Company registered under the Companies Act, 2013 provides distinct legal personality, limited shareholder liability, and strong institutional credibility with banks, vendors, and institutional investors.',
      'MyCompanyWala manages the entire SPICe+ incorporation workflow—from RUN name reservation and Class 3 DSC issuance to MOA/AOA drafting, DIN allotment, PAN/TAN issuance, and Certificate of Incorporation.',
    ],
    applicability: [
      'Growth-focused startups seeking venture capital or angel equity investment',
      'Technology, manufacturing, and professional service businesses scaling nationally',
      'Founders requiring clear shareholding splits and limited personal asset liability',
    ],
    documentsRequired: [
      'PAN Card of all proposed directors and shareholders (mandatory for Indian nationals)',
      'Identity proof: Aadhaar Card, Passport, Voter ID, or Driving Licence',
      'Latest address proof (Bank Statement, Electricity, Mobile, or Gas Bill within 2 months)',
      'Passport-size photographs of all directors',
      'Registered office proof: Utility bill (within 2 months) + Rent Agreement & Owner NOC (or Sale Deed if owned)',
    ],
    processSteps: [
      {
        title: 'DSC & Name Reservation',
        detail: 'Obtain Class 3 Digital Signature Certificates and apply for company name approval via SPICe+ Part A.',
      },
      {
        title: 'MOA, AOA & Statutory Declarations',
        detail: 'Draft Memorandum and Articles of Association along with INC-9 and DIR-2 director consents.',
      },
      {
        title: 'SPICe+ Integrated Filing',
        detail: 'Submit consolidated incorporation, DIN, PAN, TAN, EPFO, ESIC, and bank account opening forms with MCA.',
      },
      {
        title: 'Certificate of Incorporation',
        detail: 'Receive COI with CIN, corporate PAN, and TAN to commence business operations and open current account.',
      },
    ],
    deliverables: [
      'Certificate of Incorporation (COI) with Corporate Identification Number (CIN)',
      'Digital Signature Certificates (DSC) & Director Identification Numbers (DIN)',
      'Digitally signed e-MOA & e-AOA',
      'Company PAN & TAN allotment letters',
    ],
    faqs: [
      {
        question: 'How many directors and shareholders are needed?',
        answer: 'A minimum of 2 directors (at least one resident in India) and 2 shareholders. The same two individuals may hold both roles.',
      },
      {
        question: 'Is there any mandatory minimum paid-up capital?',
        answer: 'No. Following the Companies (Amendment) Act, 2015, there is no minimum ₹1 lakh paid-up capital requirement.',
      },
    ],
  },
  {
    slug: 'limited-liability-partnership-registration',
    legacyPhpPath: '/limited-liability-partnership-reg.php',
    title: 'Limited Liability Partnership (LLP) Registration',
    shortTitle: 'LLP Registration',
    categoryId: 'company-registration',
    categoryTitle: 'Company Registration',
    statutoryAuthority: 'Ministry of Corporate Affairs (LLP Act, 2008)',
    typicalTimeline: '8 – 12 Working Days',
    summary:
      'Combine partnership flexibility with limited liability protection and lower annual compliance costs under the LLP Act, 2008.',
    overview: [
      'An LLP is suited for professional practices, consulting firms, family enterprises, and closely held businesses that want limited liability without rigid board meeting and dividend distribution formalities.',
      'We handle RUN-LLP name reservation, DPIN allotment, FiLLiP incorporation filing, and tailored LLP Agreement drafting (Form 3) defining profit-sharing ratios and partner duties.',
    ],
    applicability: [
      'Consulting firms, agencies, legal/CA practices, and service partnerships',
      'Small and mid-sized businesses seeking limited liability with lower statutory overhead',
      'Joint ventures governed by customized profit-sharing clauses',
    ],
    documentsRequired: [
      'PAN Card and Aadhaar/Passport/Voter ID of all Designated Partners',
      'Recent bank statement or utility bill of partners (not older than 2 months)',
      'Registered office electricity/water bill + Rent Agreement & NOC from property owner',
    ],
    processSteps: [
      { title: 'DSC & Name Approval', detail: 'Procure Class 3 DSCs for designated partners and reserve the LLP name via RUN-LLP.' },
      { title: 'FiLLiP Incorporation Filing', detail: 'File the integrated LLP incorporation form and DPIN applications with the Registrar.' },
      { title: 'Certificate of Incorporation', detail: 'Receive the LLPIN and incorporation certificate from the MCA.' },
      { title: 'LLP Agreement (Form 3)', detail: 'Draft, execute on stamp paper, and file the LLP Agreement within 30 days of incorporation.' },
    ],
    deliverables: [
      'LLP Certificate of Incorporation with LLPIN',
      'Designated Partner Identification Numbers (DPIN)',
      'Customized LLP Agreement & Form 3 acknowledgement',
      'PAN & TAN of the LLP',
    ],
    faqs: [
      {
        question: 'Can a salaried person become a partner in an LLP?',
        answer: 'Yes, subject to the terms of their employment contract, an individual can be a partner or designated partner in an LLP.',
      },
    ],
  },
  {
    slug: 'one-person-company-registration',
    legacyPhpPath: '/one-person-company-registration.php',
    title: 'One Person Company (OPC) Registration',
    shortTitle: 'One Person Company',
    categoryId: 'company-registration',
    categoryTitle: 'Company Registration',
    statutoryAuthority: 'Ministry of Corporate Affairs (MCA)',
    typicalTimeline: '7 – 10 Working Days',
    summary:
      'Incorporate a full corporate entity as a solo entrepreneur with limited liability, sole ownership control, and a mandatory nominee safeguard.',
    overview: [
      'Introduced under the Companies Act, 2013, a One Person Company allows a single resident Indian citizen to enjoy corporate status and limited personal liability without needing a co-founder.',
      'MyCompanyWala prepares the SPICe+ incorporation dossier, nominee consent (Form INC-3), and MOA/AOA so solo founders can launch with institutional credibility.',
    ],
    applicability: [
      'Solo founders, independent consultants, creators, and boutique agencies',
      'Sole proprietors upgrading to a limited liability corporate structure',
    ],
    documentsRequired: [
      'PAN, Identity Proof, and Address Proof of the sole member/director',
      'PAN, Identity Proof, Address Proof, and signed INC-3 consent of the Nominee',
      'Registered office utility bill, Rent Agreement, and owner NOC',
    ],
    processSteps: [
      { title: 'DSC & Nominee Consent', detail: 'Obtain DSC for the sole director and secure signed INC-3 consent from the nominee.' },
      { title: 'Name Reservation', detail: 'Apply for unique name approval with "(OPC) Private Limited" suffix.' },
      { title: 'SPICe+ Submission', detail: 'File e-MOA, e-AOA, and SPICe+ forms with the Registrar of Companies.' },
      { title: 'Incorporation & PAN/TAN', detail: 'Receive Certificate of Incorporation, CIN, corporate PAN, and TAN.' },
    ],
    deliverables: [
      'OPC Certificate of Incorporation',
      'Digitally signed e-MOA, e-AOA & Nominee INC-3 filing',
      'Corporate PAN & TAN',
    ],
    faqs: [
      {
        question: 'Can an OPC be converted into a Private Limited Company later?',
        answer: 'Yes, an OPC can convert voluntarily into a Private Limited or Public Limited company as the business scales or brings in investors.',
      },
    ],
  },
  {
    slug: 'public-limited-company-registration',
    legacyPhpPath: '/pblc.php',
    title: 'Public Limited Company Registration',
    shortTitle: 'Public Limited Company',
    categoryId: 'company-registration',
    categoryTitle: 'Company Registration',
    statutoryAuthority: 'Ministry of Corporate Affairs (MCA)',
    typicalTimeline: '12 – 15 Working Days',
    summary:
      'Establish a large-scale corporate structure with minimum 3 directors and 7 shareholders designed for broad capital access and institutional governance.',
    overview: [
      'A Public Limited Company offers unrestricted share transferability, institutional governance standards, and eligibility to raise capital from a wide shareholder base or list on exchanges in the future.',
    ],
    applicability: [
      'Medium and large enterprises planning broad equity participation',
      'Capital-intensive infrastructure, fintech, and manufacturing ventures',
    ],
    documentsRequired: [
      'PAN, Aadhaar/Passport, and address proofs of at least 3 directors and 7 subscribers',
      'Registered office address documents and owner NOC',
    ],
    processSteps: [
      { title: 'DSC & Name Approval', detail: 'Procure DSCs for directors and reserve the Public Limited name.' },
      { title: 'MOA & AOA Drafting', detail: 'Prepare governance articles aligned with Table F / Companies Act 2013.' },
      { title: 'MCA Incorporation Filing', detail: 'File SPICe+ forms and obtain COI.' },
      { title: 'Commencement of Business', detail: 'File INC-20A declaration after initial share capital subscription deposit.' },
    ],
    deliverables: ['Certificate of Incorporation', 'DINs for Directors', 'MOA, AOA, PAN & TAN'],
    faqs: [
      {
        question: 'What is the minimum number of directors and members required?',
        answer: 'A Public Limited Company requires at least 3 directors and 7 shareholders.',
      },
    ],
  },
  {
    slug: 'nidhi-and-section-8-company-registration',
    legacyPhpPath: '/nc.php',
    title: 'Nidhi Company & Section 8 (NGO) Registration',
    shortTitle: 'Nidhi / Section 8 Company',
    categoryId: 'company-registration',
    categoryTitle: 'Company Registration',
    statutoryAuthority: 'Ministry of Corporate Affairs (MCA)',
    typicalTimeline: '12 – 18 Working Days',
    summary:
      'Incorporate non-profit Section 8 organizations (education, charity, social welfare) or Nidhi mutual benefit companies with full statutory compliance.',
    overview: [
      'Section 8 Companies are non-profit entities licensed by the Central Government to promote commerce, art, science, education, charity, or environmental protection, reinvesting surplus into their objectives.',
      'Nidhi Companies are mutual benefit entities governed by Nidhi Rules, 2014 to cultivate thrift and savings exclusively among members.',
    ],
    applicability: [
      'Foundations, charitable trusts, CSR implementation partners, and non-profits (Section 8)',
      'Member-only mutual thrift and lending societies (Nidhi Company)',
    ],
    documentsRequired: [
      'Director & promoter PAN, ID, and address proofs',
      'Detailed object clause, projected 3-year income & expenditure statement (for Section 8)',
      'Registered office utility bill, lease deed, and owner NOC',
    ],
    processSteps: [
      { title: 'DSC & Name Reservation', detail: 'Reserve name with appropriate suffix (Foundation, Association, Welfare, or Nidhi Limited).' },
      { title: 'License & Object Drafting', detail: 'Prepare INC-12 / SPICe+ objects and financial projections.' },
      { title: 'ROC Scrutiny & Approval', detail: 'Address registrar queries and obtain Central Government license where applicable.' },
      { title: 'Incorporation Certificate', detail: 'Receive Certificate of Incorporation, PAN, and TAN.' },
    ],
    deliverables: ['Section 8 License / COI', 'MOA & AOA', 'PAN & TAN'],
    faqs: [
      {
        question: 'Can a Section 8 Company apply for 12A and 80G tax exemptions?',
        answer: 'Yes. Once incorporated, a Section 8 Company can apply for Section 12A and 80G registrations with the Income Tax Department.',
      },
    ],
  },
  {
    slug: 'sole-proprietorship-registration',
    legacyPhpPath: '/sp.php',
    title: 'Sole Proprietorship Registration',
    shortTitle: 'Sole Proprietorship',
    categoryId: 'company-registration',
    categoryTitle: 'Company Registration',
    statutoryAuthority: 'MSME / GST / Municipal Authorities',
    typicalTimeline: '3 – 6 Working Days',
    summary:
      'Launch a single-owner business swiftly using Udyam MSME registration, GST registration, or Shop & Establishment Act licensing.',
    overview: [
      'A Sole Proprietorship is the simplest business structure in India for solo traders, freelancers, and local retail operators, established via statutory registrations such as GST, Udyam (MSME), or Shop & Establishment Act.',
    ],
    applicability: [
      'Independent traders, local retailers, and solo service providers',
      'Freelancers seeking a dedicated business bank account and GSTIN',
    ],
    documentsRequired: [
      'PAN Card and Aadhaar Card of the proprietor',
      'Business premise utility bill and Rent Agreement / NOC',
      'Cancelled cheque or bank passbook copy',
    ],
    processSteps: [
      { title: 'Select Statutory Proof', detail: 'Determine the right primary registration (GST, Udyam MSME, or Shop Act).' },
      { title: 'Application Filing', detail: 'Submit proprietor KYC and business premises details on government portals.' },
      { title: 'Verification & Issuance', detail: 'Receive official registration certificates ready for current bank account opening.' },
    ],
    deliverables: ['Udyam Registration / GSTIN / Shop Act Certificate', 'Advisory for current account opening'],
    faqs: [
      {
        question: 'Does a Sole Proprietorship offer limited liability?',
        answer: 'No. In a proprietorship, the owner and business are legally the same entity. For limited liability as a solo founder, consider an OPC.',
      },
    ],
  },
  {
    slug: 'partnership-firm-registration',
    legacyPhpPath: '/partnership.php',
    title: 'Partnership Firm Registration',
    shortTitle: 'Partnership Firm',
    categoryId: 'company-registration',
    categoryTitle: 'Company Registration',
    statutoryAuthority: 'Registrar of Firms (Indian Partnership Act, 1932)',
    typicalTimeline: '7 – 12 Working Days',
    summary:
      'Draft a legally enforceable Partnership Deed, obtain firm PAN/TAN, and optionally register with the Registrar of Firms.',
    overview: [
      'A Partnership Firm governed by the Indian Partnership Act, 1932 allows two or more individuals to co-own and operate a business based on mutually agreed profit-sharing ratios, capital contributions, and management rights.',
    ],
    applicability: [
      'Co-owned family businesses, retail ventures, and trading partnerships',
      'Founders seeking low-cost co-ownership without corporate ROC filings',
    ],
    documentsRequired: [
      'PAN & Aadhaar of all partners',
      'Principal place of business address proof and NOC',
      'Agreed capital ratio and profit-sharing terms',
    ],
    processSteps: [
      { title: 'Partnership Deed Drafting', detail: 'Draft customized deed covering capital, remuneration, interest, and dispute resolution.' },
      { title: 'Execution & Stamp Duty', detail: 'Print on appropriate non-judicial stamp paper and execute before witnesses/notary.' },
      { title: 'Firm PAN & Registration', detail: 'Apply for Firm PAN and submit Form 1 with the Registrar of Firms if registered.' },
    ],
    deliverables: ['Drafted Partnership Deed', 'Firm PAN Card', 'Registration Certificate (for registered firms)'],
    faqs: [
      {
        question: 'Is registering a Partnership Firm with the Registrar of Firms mandatory?',
        answer: 'While optional under the Act, registering with the Registrar of Firms is strongly recommended so the firm can legally enforce rights against third parties in court.',
      },
    ],
  },
  {
    slug: 'gst-registration-and-returns',
    legacyPhpPath: '/GST.php',
    title: 'GST Registration & Return Filing',
    shortTitle: 'GST Registration & Returns',
    categoryId: 'gst-registration-and-returns',
    categoryTitle: 'GST Registration and Returns',
    statutoryAuthority: 'Goods & Services Tax Network (GSTN / CBIC)',
    typicalTimeline: '3 – 7 Working Days (Registration)',
    summary:
      'Complete GSTIN registration, regular GSTR-1 & GSTR-3B return filings, ITC reconciliation (GSTR-2B), LUT filings, and GST notice replies.',
    overview: [
      'Whether crossing statutory turnover limits, selling on e-commerce marketplaces, or supplying goods interstate, accurate GST registration and timely monthly/quarterly return filing protect your business from late fees and ITC blocks.',
      'MyCompanyWala manages end-to-end GST REG-01 applications, clarification responses (REG-03/04), monthly or QRMP return filings, and GSTR-9 annual reconciliations.',
    ],
    applicability: [
      'Businesses exceeding statutory turnover thresholds or making interstate supplies',
      'E-commerce sellers on Amazon, Flipkart, or D2C platforms',
      'B2B service providers and exporters seeking Input Tax Credit or LUT zero-rated exports',
    ],
    documentsRequired: [
      'PAN & Aadhaar of proprietor/partners/directors',
      'Certificate of Incorporation / Partnership Deed (for companies/LLPs/firms)',
      'Principal place of business electricity bill + Rent Agreement & Owner NOC',
      'Bank account cancelled cheque or first-page passbook',
    ],
    processSteps: [
      { title: 'Document Verification', detail: 'Validate HSN/SAC codes, address proof consistency, and Aadhaar authentication readiness.' },
      { title: 'GST REG-01 Filing', detail: 'Submit application on the GST portal and complete Aadhaar e-KYC / ARN generation.' },
      { title: 'Clarification & GSTIN', detail: 'Respond to any officer REG-03 query promptly and obtain GSTIN Certificate (REG-06).' },
      { title: 'Ongoing Return Compliance', detail: 'Monthly/quarterly GSTR-1, GSTR-3B, and GSTR-2B ITC reconciliation.' },
    ],
    deliverables: [
      'GSTIN Registration Certificate (Form GST REG-06)',
      'Monthly / Quarterly GSTR-1 & GSTR-3B acknowledgements',
      'Input Tax Credit reconciliation summary',
    ],
    faqs: [
      {
        question: 'Can I file GST returns through MyCompanyWala if my GSTIN was registered elsewhere?',
        answer: 'Yes. You can onboard your existing GSTIN for monthly or quarterly return filing and ITC reconciliation.',
      },
    ],
  },
  {
    slug: 'trademark-registration',
    legacyPhpPath: '/trademark-registration.php',
    title: 'Trademark Registration',
    shortTitle: 'Trademark Registration',
    categoryId: 'trademark-registration',
    categoryTitle: 'Trademark Registration',
    statutoryAuthority: 'Controller General of Patents, Designs & Trade Marks (IP India)',
    typicalTimeline: '1 – 2 Days for ™ Filing · 6 – 12 Months Registration',
    summary:
      'Protect your brand name, wordmark, logo, or slogan across 45 Nice classes with thorough public search and Form TM-A filing.',
    overview: [
      'A registered trademark grants exclusive nationwide statutory rights over your brand name, logo, or tagline, preventing unauthorized imitation and strengthening valuation.',
      'Our IP desk conducts comprehensive phonetic and visual availability searches across relevant Nice Classes before filing Form TM-A so your mark stands the best chance of smooth acceptance.',
    ],
    applicability: [
      'Startups, D2C brands, SaaS products, manufacturers, and service agencies',
      'Businesses launching new product lines, logos, or taglines requiring ™ protection',
    ],
    documentsRequired: [
      'Applicant identity & address proof (PAN, Aadhaar, or COI for companies)',
      'Brand name, tagline, and high-resolution logo image (if device mark)',
      'MSME / Udyam or Startup India DPIIT certificate (for 50% government fee rebate)',
      'Signed Power of Attorney (Form TM-48) & User Affidavit (if claiming prior use)',
    ],
    processSteps: [
      { title: 'Comprehensive TM Search', detail: 'Screen identical and phonetically similar marks across relevant Nice classifications.' },
      { title: 'Form TM-A Filing', detail: 'Submit application with IP India; receive TM application number to start using ™.' },
      { title: 'Examination & Journal', detail: 'Track Examination Report, publish in the Trademark Journal for 4 months.' },
      { title: 'Registration Certificate', detail: 'Receive ® Registration Certificate valid for 10 years (renewable indefinitely).' },
    ],
    deliverables: [
      'Trademark Search & Class Recommendation Report',
      'Form TM-A Official Filing Receipt (enabling ™ usage)',
      'Ongoing status monitoring through ® Certificate issuance',
    ],
    faqs: [
      {
        question: 'When can I start using the ™ symbol vs ® symbol?',
        answer: 'You can use ™ immediately after receiving the TM-A filing acknowledgement. The ® symbol can be used only after the final Registration Certificate is granted.',
      },
    ],
  },
  {
    slug: 'trademark-objection',
    legacyPhpPath: '/trademark-objection.php',
    title: 'Trademark Objection Reply',
    shortTitle: 'Trademark Objection',
    categoryId: 'trademark-registration',
    categoryTitle: 'Trademark Registration',
    statutoryAuthority: 'Trade Marks Registry (IP India)',
    typicalTimeline: '3 – 5 Working Days to Draft & File',
    summary:
      'Draft legally reasoned replies to Section 9 and Section 11 Examination Reports within the strict 30-day statutory window.',
    overview: [
      'When the Trademark Examiner raises objections under Section 9 (absolute grounds) or Section 11 (relative similarity with prior marks), failing to respond within 30 days results in abandonment of your application.',
      'We analyze cited conflicting marks, compile supporting evidence of distinctiveness or prior commercial use, and file a comprehensive legal response.',
    ],
    applicability: [
      'Applicants whose trademark status shows "Objected" on the IP India portal',
    ],
    documentsRequired: [
      'Copy of the Examination Report & TM-A filing details',
      'Invoices, domain records, marketing material, or social proof establishing prior use',
      'Signed Form TM-48 Authorization',
    ],
    processSteps: [
      { title: 'Report Analysis', detail: 'Evaluate Section 9 / Section 11 citations and distinguish goods, services, or visual/phonetic structure.' },
      { title: 'Legal Reply Drafting', detail: 'Draft persuasive written submissions citing judicial precedents and usage evidence.' },
      { title: 'Portal Submission', detail: 'File the Examination Report reply before the statutory 30-day deadline.' },
    ],
    deliverables: ['Detailed Legal Examination Reply', 'Official IP India Filing Acknowledgement'],
    faqs: [
      {
        question: 'What happens if a Trademark Objection reply is not filed on time?',
        answer: 'The Registry marks the application as Abandoned, requiring a fresh filing and loss of priority date.',
      },
    ],
  },
  {
    slug: 'trademark-opposition',
    legacyPhpPath: '/trademark-opposition-cases.php',
    title: 'Trademark Opposition & Hearing Defense',
    shortTitle: 'Trademark Opposition',
    categoryId: 'trademark-registration',
    categoryTitle: 'Trademark Registration',
    statutoryAuthority: 'Trade Marks Registry (IP India)',
    typicalTimeline: 'Statutory Notice / Counter-Statement Windows',
    summary:
      'File notices of opposition (TM-O), counter-statements, evidence affidavits (Rule 45/46), and represent clients at Show Cause / Opposition hearings.',
    overview: [
      'During the 4-month Trademark Journal publication period, third parties may oppose an advertised mark—or you may oppose an infringing mark filed by a competitor.',
    ],
    applicability: [
      'Brand owners defending against third-party TM-O notices or opposing copycat filings',
    ],
    documentsRequired: [
      'TM Application / Journal Advertisement details',
      'Prior adoption & commercial usage proofs (invoices, GST, ads, registrations)',
    ],
    processSteps: [
      { title: 'Opposition / Counter-Statement', detail: 'Prepare TM-O Notice of Opposition or Counter-Statement within 2 months.' },
      { title: 'Evidence Stage', detail: 'Draft and file Rule 45 / 46 / 47 evidence affidavits with documentary annexures.' },
      { title: 'Hearing Representation', detail: 'Present oral arguments before the Registrar of Trade Marks.' },
    ],
    deliverables: ['Filed TM-O / Counter-Statement', 'Evidence Affidavits & Hearing Representation'],
    faqs: [
      {
        question: 'How long does an applicant have to file a Counter-Statement to an opposition?',
        answer: 'Exactly 2 months from the date of receipt of the Notice of Opposition (non-extendable).',
      },
    ],
  },
  {
    slug: 'trademark-renewal',
    legacyPhpPath: '/trademark-renewal.php',
    title: 'Trademark Renewal & Restoration',
    shortTitle: 'Trademark Renewal',
    categoryId: 'trademark-registration',
    categoryTitle: 'Trademark Registration',
    statutoryAuthority: 'Trade Marks Registry (IP India)',
    typicalTimeline: '2 – 4 Working Days',
    summary:
      'Renew registered trademarks via Form TM-R for another 10-year term or file restoration for recently lapsed marks.',
    overview: [
      'A registered trademark remains valid for 10 years and can be renewed perpetually in 10-year increments by filing Form TM-R prior to expiry (or within the grace/restoration period).',
    ],
    applicability: [
      'Owners of registered trademarks approaching their 10-year renewal date or within 6–12 months post-expiry',
    ],
    documentsRequired: ['Registered Trademark Number & Certificate copy', 'Applicant KYC & Form TM-48'],
    processSteps: [
      { title: 'Status Verification', detail: 'Verify trademark expiry window and applicable government fee / surcharge.' },
      { title: 'Form TM-R Filing', detail: 'Submit renewal or restoration application on the IP India portal.' },
      { title: 'Renewal Confirmation', detail: 'Receive renewal acknowledgement and updated 10-year validity status.' },
    ],
    deliverables: ['Form TM-R Official Receipt', 'Updated Trademark Validity Confirmation'],
    faqs: [
      {
        question: 'How early can a trademark be renewed?',
        answer: 'Form TM-R can be filed up to 1 year before the expiration date of the current 10-year registration.',
      },
    ],
  },
  {
    slug: 'income-tax-return-filing',
    legacyPhpPath: '/income-tax-return.php',
    title: 'Income Tax Return (ITR) & 12A/80G Compliance',
    shortTitle: 'Income Tax Return',
    categoryId: 'income-tax-and-tds',
    categoryTitle: 'Income Tax and TDS',
    statutoryAuthority: 'Income Tax Department of India',
    typicalTimeline: '2 – 5 Working Days',
    summary:
      'Accurate ITR-1 to ITR-7 filings for companies, LLPs, partnership firms, trusts, startups, and salaried or business individuals.',
    overview: [
      'Timely and accurate Income Tax filing avoids late fees under Section 234F, preserves carry-forward of business losses, and supports bank loan and tender eligibility.',
    ],
    applicability: [
      'Private Limited Companies, OPCs & LLPs (mandatory annual ITR regardless of profit)',
      'Individuals, HUFs, Freelancers, Firms, and Section 8 NGOs',
    ],
    documentsRequired: [
      'PAN, Bank Statements, Form 26AS, AIS/TIS',
      'Audited / Provisional Balance Sheet & Profit & Loss statement (for businesses)',
      'Form 16 / 16A & investment deduction proofs (if applicable)',
    ],
    processSteps: [
      { title: 'Financial & AIS Reconciliation', detail: 'Cross-check Form 26AS, AIS/TIS, and ledger books.' },
      { title: 'Computation & Tax Optimization', detail: 'Compute taxable income, deductions, and MAT/corporate tax applicability.' },
      { title: 'e-Filing & Verification', detail: 'File the applicable ITR form and complete e-verification.' },
    ],
    deliverables: ['Income Tax Computation Sheet', 'Filed ITR-V Acknowledgement'],
    faqs: [
      {
        question: 'Must a Private Limited Company file ITR if it had zero revenue?',
        answer: 'Yes. All incorporated companies and LLPs must file an annual Income Tax Return irrespective of turnover or profit.',
      },
    ],
  },
  {
    slug: 'tds-return-filing',
    legacyPhpPath: '/tds-return.php',
    title: 'Quarterly TDS Return Filing',
    shortTitle: 'TDS Return Filing',
    categoryId: 'income-tax-and-tds',
    categoryTitle: 'Income Tax and TDS',
    statutoryAuthority: 'TRACES / Income Tax Department',
    typicalTimeline: '2 – 4 Working Days per Quarter',
    summary:
      'Prepare, validate, and file quarterly Form 24Q (Salary), Form 26Q (Non-Salary), and Form 27Q TDS returns along with Form 16/16A generation.',
    overview: [
      'Businesses deducting Tax at Source must deposit TDS monthly and file quarterly TDS statements on TRACES to prevent ₹200/day late fees under Section 234E and disallowance of business expenses.',
    ],
    applicability: ['Companies, LLPs, and tax-audit entities holding a TAN and deducting TDS'],
    documentsRequired: ['TAN details & TRACES login', 'Challan CINs (Challan 281)', 'Deductee PANs, payment dates, and section codes'],
    processSteps: [
      { title: 'Challan & Deductee Mapping', detail: 'Verify challan balances and validate deductee PANs via RPU.' },
      { title: 'FVU Generation & Upload', detail: 'Generate File Validation Utility (.fvu) file and submit quarterly return.' },
      { title: 'Form 16 / 16A Issuance', detail: 'Download authenticated TDS certificates from TRACES.' },
    ],
    deliverables: ['Quarterly TDS Return Receipt', 'Form 16 / 16A Certificates'],
    faqs: [
      {
        question: 'What are the quarterly TDS return due dates?',
        answer: 'Q1 (Apr–Jun): July 31 · Q2 (Jul–Sep): October 31 · Q3 (Oct–Dec): January 31 · Q4 (Jan–Mar): May 31.',
      },
    ],
  },
  {
    slug: 'annual-compliance-private-limited',
    legacyPhpPath: '/Annual.php',
    title: 'Annual Compliance for Private Limited Company',
    shortTitle: 'Pvt Ltd Annual Compliance',
    categoryId: 'annual-compliance',
    categoryTitle: 'Annual Compliance',
    statutoryAuthority: 'Registrar of Companies (ROC / MCA)',
    typicalTimeline: 'Ongoing Annual Retainer / Statutory Windows',
    summary:
      'Complete ROC annual compliance including DIR-3 KYC, DPT-3, AGM minutes, AOC-4 financial statement filing, and MGT-7 / MGT-7A annual returns.',
    overview: [
      'Every Private Limited Company must maintain statutory registers, hold board meetings and an Annual General Meeting, and file annual financial statements (AOC-4) and annual returns (MGT-7/7A) with the ROC.',
      'Our compliance team manages the entire annual calendar proactively so directors remain protected from penalties and disqualification.',
    ],
    applicability: ['All active Private Limited Companies incorporated in India'],
    documentsRequired: [
      'Audited Financial Statements & Auditor Report',
      'Board Report, AGM Notice & Attendance details',
      'Shareholding pattern & director DSCs',
    ],
    processSteps: [
      { title: 'Board & AGM Documentation', detail: 'Prepare Board Meeting minutes, Directors’ Report, and AGM resolution pack.' },
      { title: 'AOC-4 Financial Filing', detail: 'File audited Balance Sheet, P&L, and notes within 30 days of AGM.' },
      { title: 'MGT-7 / MGT-7A Filing', detail: 'Submit Annual Return within 60 days of AGM along with DIR-3 KYC & ADT-1.' },
    ],
    deliverables: ['Filed AOC-4 & MGT-7/7A Challans', 'Board & AGM Minutes Pack', 'DIR-3 KYC Confirmations'],
    faqs: [
      {
        question: 'What is the penalty for late filing of AOC-4 or MGT-7?',
        answer: 'Delayed ROC filings attract an additional government fee of ₹100 per day per form with no upper cap.',
      },
    ],
  },
  {
    slug: 'llp-annual-compliance',
    legacyPhpPath: '/llp-annual-compliances.php',
    title: 'LLP Annual Compliance (Form 11 & Form 8)',
    shortTitle: 'LLP Annual Compliance',
    categoryId: 'annual-compliance',
    categoryTitle: 'Annual Compliance',
    statutoryAuthority: 'Registrar of Companies (MCA)',
    typicalTimeline: 'May 30 (Form 11) & Oct 30 (Form 8)',
    summary:
      'Mandatory annual filing of Form 11 (Annual Return) and Form 8 (Statement of Account & Solvency) plus DIR-3 KYC for all LLPs.',
    overview: [
      'Even if an LLP has nil turnover or zero transactions during the financial year, filing Form 11 by May 30 and Form 8 by October 30 is compulsory under the LLP Act, 2008.',
    ],
    applicability: ['All registered Limited Liability Partnerships in India'],
    documentsRequired: ['LLP Financial Statements / Trial Balance', 'Contribution details & Designated Partner DSCs'],
    processSteps: [
      { title: 'Form 11 Filing (May 30)', detail: 'Submit annual summary of partners and contributions.' },
      { title: 'Form 8 Solvency Filing (Oct 30)', detail: 'File Statement of Account, Solvency & Balance Sheet.' },
      { title: 'DIR-3 KYC & ITR-5', detail: 'Complete designated partner KYC and LLP Income Tax Return.' },
    ],
    deliverables: ['Form 11 & Form 8 MCA Receipts', 'Partner DIR-3 KYC Receipts'],
    faqs: [
      {
        question: 'When is statutory audit mandatory for an LLP?',
        answer: 'An LLP requires a statutory audit if its annual turnover exceeds ₹40 lakh or partner contribution exceeds ₹25 lakh.',
      },
    ],
  },
  {
    slug: 'opc-annual-compliance',
    legacyPhpPath: '/annual-compliances-for-one-person-company.php',
    title: 'Annual Compliance for One Person Company (OPC)',
    shortTitle: 'OPC Annual Compliance',
    categoryId: 'annual-compliance',
    categoryTitle: 'Annual Compliance',
    statutoryAuthority: 'Registrar of Companies (MCA)',
    typicalTimeline: '180 Days from FY Close (AOC-4) & MGT-7A',
    summary:
      'Dedicated annual ROC filing (AOC-4, MGT-7A), DIR-3 KYC, and Income Tax filing for One Person Companies.',
    overview: [
      'While OPCs are exempt from holding an AGM, they must still close accounts, get them audited, and file Form AOC-4 within 180 days of the financial year end along with Form MGT-7A.',
    ],
    applicability: ['All registered One Person Companies (OPCs)'],
    documentsRequired: ['Audited Financials', 'Director DSC & Bank Statements', 'Board Resolution record'],
    processSteps: [
      { title: 'Financial Finalization', detail: 'Coordinate statutory audit and Board approval.' },
      { title: 'AOC-4 & MGT-7A Filing', detail: 'File annual financial statement and abridged annual return on MCA.' },
    ],
    deliverables: ['AOC-4 & MGT-7A Acknowledgements', 'DIR-3 KYC Confirmation'],
    faqs: [
      {
        question: 'Is an Annual General Meeting required for an OPC?',
        answer: 'No. OPCs are exempt from holding an AGM, though financial statements must still be filed within 180 days of FY close.',
      },
    ],
  },
  {
    slug: 'roc-annual-filing',
    legacyPhpPath: '/roc-annual-filing.php',
    title: 'ROC Annual Filing & Event-Based Compliance',
    shortTitle: 'ROC Annual Filing',
    categoryId: 'annual-compliance',
    categoryTitle: 'Annual Compliance',
    statutoryAuthority: 'Registrar of Companies (MCA)',
    typicalTimeline: '3 – 7 Working Days',
    summary:
      'Comprehensive ROC e-Form filings including AOC-4, MGT-7, ADT-1, PAS-3, CHG-1, and INC-20A Commencement of Business.',
    overview: [
      'Keep your company’s MCA master data accurate and penalty-free with timely annual and event-based ROC filings prepared and certified by professionals.',
    ],
    applicability: ['Private Limited, Public Limited, OPC, and Section 8 Companies'],
    documentsRequired: ['Audited Balance Sheet & Board Resolutions', 'Authorized signatory DSC'],
    processSteps: [
      { title: 'Statutory Review', detail: 'Audit pending MCA forms and compliance calendar.' },
      { title: 'e-Form Preparation & Certification', detail: 'Draft, digitally sign, and upload forms on MCA V3.' },
    ],
    deliverables: ['SRN Receipts & Certified MCA Forms'],
    faqs: [
      {
        question: 'What is INC-20A?',
        answer: 'INC-20A is the mandatory Declaration of Commencement of Business to be filed within 180 days of company incorporation.',
      },
    ],
  },
  {
    slug: 'xbrl-filings',
    legacyPhpPath: '/xbrl.php',
    title: 'XBRL Financial Statement Filing',
    shortTitle: 'XBRL Filings',
    categoryId: 'annual-compliance',
    categoryTitle: 'Annual Compliance',
    statutoryAuthority: 'Ministry of Corporate Affairs (MCA)',
    typicalTimeline: '4 – 7 Working Days',
    summary:
      'Accurate XBRL taxonomy tagging, validation tool scrutiny, and Form AOC-4 XBRL filing for qualifying Indian corporates.',
    overview: [
      'Companies meeting paid-up capital (₹5 crore+), turnover (₹100 crore+), listed status, or Ind-AS thresholds must file financial statements in eXtensible Business Reporting Language (XBRL).',
    ],
    applicability: ['Qualifying Private/Public Limited Companies, Listed entities & Ind-AS companies'],
    documentsRequired: ['Audited Financial Statements in Word/Excel', 'Board & Auditor Reports', 'Director & Professional DSC'],
    processSteps: [
      { title: 'Taxonomy Tagging', detail: 'Map financial line items accurately to the latest MCA C&I or Ind-AS taxonomy.' },
      { title: 'MCA XBRL Validation', detail: 'Scrub XML instance document through the MCA validation tool.' },
      { title: 'AOC-4 XBRL Submission', detail: 'Attach validated XBRL document and file AOC-4 XBRL.' },
    ],
    deliverables: ['Validated XBRL Instance Document', 'Filed AOC-4 XBRL SRN Receipt'],
    faqs: [
      {
        question: 'Who is mandated to file in XBRL format?',
        answer: 'Listed companies, their Indian subsidiaries, companies with paid-up capital of ₹5 crore or more, turnover of ₹100 crore or more, and Ind-AS companies.',
      },
    ],
  },
  {
    slug: 'fssai-registration',
    legacyPhpPath: '/fssai-registration.php',
    title: 'FSSAI Registration & Food License (Basic / State / Central)',
    shortTitle: 'FSSAI Registration',
    categoryId: 'fssai-registration',
    categoryTitle: 'FSSAI Registration',
    statutoryAuthority: 'Food Safety and Standards Authority of India (FoSCoS)',
    typicalTimeline: '5 – 15 Working Days',
    summary:
      'Obtain mandatory 14-digit FSSAI Registration, State License, or Central License for restaurants, cloud kitchens, food manufacturers, and e-commerce food sellers.',
    overview: [
      'Every Food Business Operator (FBO) in India must hold an active FSSAI registration or license depending on annual turnover and operational scale.',
      'We handle FoSCoS portal classification, Form A / Form B filing, inspection readiness guidance, and annual return filings.',
    ],
    applicability: [
      'Basic Registration: Turnover up to ₹12 lakh/year',
      'State License: Turnover ₹12 lakh – ₹20 crore/year',
      'Central License: Turnover above ₹20 crore, importers, or multi-state operations',
    ],
    documentsRequired: [
      'Photo & KYC of proprietor/directors',
      'Food safety management plan & product category list',
      'Premises proof (Rent Agreement + NOC) & municipal/trade documents (for State/Central)',
    ],
    processSteps: [
      { title: 'Category & Eligibility Check', detail: 'Identify Basic, State, or Central license tier and Kind of Business (KoB) codes.' },
      { title: 'FoSCoS Application Filing', detail: 'Submit Form A or Form B with supporting declarations.' },
      { title: 'License Issuance', detail: 'Track authority queries and deliver your 14-digit FSSAI certificate.' },
    ],
    deliverables: ['14-Digit FSSAI Registration / License Certificate', 'Validity & Renewal Advisory'],
    faqs: [
      {
        question: 'Is FSSAI required for Swiggy/Zomato cloud kitchens?',
        answer: 'Yes. Food delivery platforms mandatorily require a valid 14-digit FSSAI number prior to merchant onboarding.',
      },
    ],
  },
  {
    slug: 'import-export-code-registration',
    legacyPhpPath: '/import-export-registration.php',
    title: 'Import Export Code (IEC) Registration',
    shortTitle: 'Import Export Code',
    categoryId: 'import-export-code',
    categoryTitle: 'Import Export Code',
    statutoryAuthority: 'Directorate General of Foreign Trade (DGFT)',
    typicalTimeline: '2 – 4 Working Days',
    summary:
      'Obtain your PAN-based DGFT Import Export Code quickly for cross-border goods trading, customs clearance, and international service remittances.',
    overview: [
      'An Import Export Code (IEC) is a mandatory 10-digit business identification number issued by the DGFT for importing goods into or exporting goods and specified services from India.',
    ],
    applicability: ['Importers, exporters, D2C cross-border sellers, and international service exporters'],
    documentsRequired: [
      'Business PAN & Incorporation/Registration proof',
      'Cancelled cheque / Bank certificate in business name',
      'Registered office utility bill & Rent Agreement / NOC',
    ],
    processSteps: [
      { title: 'DGFT Profile Setup', detail: 'Register business profile and link DSC/Aadhaar on the DGFT portal.' },
      { title: 'ANF 2A Submission', detail: 'Upload bank and branch proofs and submit IEC application.' },
      { title: 'e-IEC Certificate', detail: 'Download official DGFT e-IEC certificate.' },
    ],
    deliverables: ['DGFT e-IEC Certificate', 'Annual IEC Update Guidance'],
    faqs: [
      {
        question: 'Does an Import Export Code require renewal?',
        answer: 'IEC has lifetime validity, though DGFT mandates an annual electronic profile confirmation between April and June every year.',
      },
    ],
  },
  {
    slug: 'private-limited-to-public-limited',
    legacyPhpPath: '/conversion-of-private-limited-to-public-limited.php',
    title: 'Business Conversion (Pvt Ltd / OPC / Partnership)',
    shortTitle: 'Business Conversion',
    categoryId: 'business-conversion',
    categoryTitle: 'Business Conversion',
    statutoryAuthority: 'Registrar of Companies (MCA)',
    typicalTimeline: '15 – 25 Working Days',
    summary:
      'Convert Private Limited to Public Limited, OPC to Private Limited, or Partnership/Proprietorship into an incorporated company seamlessly.',
    overview: [
      'As enterprises expand, bringing on additional shareholders or transitioning from an informal proprietorship/partnership to a corporate body requires statutory conversion filings under the Companies Act, 2013.',
    ],
    applicability: [
      'OPCs crossing growth thresholds or onboarding co-founders/investors',
      'Private Limited companies preparing for broader equity structures',
      'Partnerships & Proprietorships seeking limited liability',
    ],
    documentsRequired: [
      'Existing COI / Partnership Deed & financial statements',
      'Board & Shareholder Special Resolutions',
      'Altered MOA & AOA',
    ],
    processSteps: [
      { title: 'Board & Shareholder Approvals', detail: 'Pass Board and EGM Special Resolutions and file MGT-14.' },
      { title: 'ROC Conversion Application', detail: 'Submit INC-27 / URC-1 or SPICe+ conversion forms with altered MOA/AOA.' },
      { title: 'Fresh Certificate of Incorporation', detail: 'Obtain updated COI reflecting the converted entity status.' },
    ],
    deliverables: ['Fresh Certificate of Incorporation', 'Altered MOA & AOA', 'MGT-14 & INC-27 Filings'],
    faqs: [
      {
        question: 'Do existing contracts remain valid after converting an entity?',
        answer: 'Yes, statutory conversion under the Companies Act preserves business continuity while updating corporate status.',
      },
    ],
  },
  {
    slug: 'company-name-change',
    legacyPhpPath: '/company-name-change.php',
    title: 'Company Name Change',
    shortTitle: 'Company Name Change',
    categoryId: 'company-changes',
    categoryTitle: 'Company Changes',
    statutoryAuthority: 'Registrar of Companies (MCA)',
    typicalTimeline: '12 – 18 Working Days',
    summary:
      'Rebrand your registered Private Limited, OPC, or LLP name with RUN reservation, MGT-14 resolution filing, and Form INC-24 approval.',
    overview: [
      'Changing a company’s legal name requires checking trademark and MCA name conflicts, obtaining Board and Shareholder approval, and filing INC-24 to receive a fresh Certificate of Incorporation.',
    ],
    applicability: ['Companies rebranding, pivoting business lines, or aligning corporate name with registered trademark'],
    documentsRequired: ['Existing COI, MOA & AOA', 'Board & EGM Special Resolutions', 'Director DSC'],
    processSteps: [
      { title: 'RUN Name Reservation', detail: 'Apply and reserve the proposed new corporate name on MCA.' },
      { title: 'Special Resolution (MGT-14)', detail: 'Convene EGM, pass Special Resolution, and file MGT-14.' },
      { title: 'INC-24 & Fresh COI', detail: 'File INC-24 with altered MOA/AOA to receive the fresh Certificate of Incorporation.' },
    ],
    deliverables: ['Fresh COI with New Name', 'Altered MOA & AOA', 'RUN, MGT-14 & INC-24 Receipts'],
    faqs: [
      {
        question: 'Does changing the company name change its CIN or PAN?',
        answer: 'No. Your CIN and PAN number remain the same; PAN is updated to reflect the new corporate name.',
      },
    ],
  },
  {
    slug: 'change-registered-office-address',
    legacyPhpPath: '/change-address-of-company.php',
    title: 'Change Registered Office Address of Company',
    shortTitle: 'Change Office Address',
    categoryId: 'company-changes',
    categoryTitle: 'Company Changes',
    statutoryAuthority: 'Registrar of Companies / Regional Director',
    typicalTimeline: '5 – 10 Days (Within City) · 45+ Days (Inter-State)',
    summary:
      'Update MCA registered office records for relocations within the same city, across ROC jurisdictions, or from one state to another.',
    overview: [
      'Every company must keep its registered office updated on MCA records. Whether shifting locally via INC-22 or across states via Regional Director approval (INC-23), we manage the complete statutory sequence.',
    ],
    applicability: ['Companies relocating headquarters within the same city, state, or across states'],
    documentsRequired: ['New premise utility bill (within 2 months)', 'Rent Agreement / Sale Deed & Owner NOC', 'Board / Special Resolution'],
    processSteps: [
      { title: 'Jurisdiction Assessment', detail: 'Identify INC-22 local shift vs MGT-14 / INC-23 inter-ROC or inter-state procedure.' },
      { title: 'MCA Filings', detail: 'Prepare resolutions, notices, and file INC-22 with verified premise proof.' },
    ],
    deliverables: ['Updated MCA Master Data', 'Filed INC-22 / RD Approval Orders'],
    faqs: [
      {
        question: 'Within how many days must a local office shift be reported to ROC?',
        answer: 'Form INC-22 must be filed within 30 days of changing the registered office.',
      },
    ],
  },
  {
    slug: 'increase-authorised-share-capital',
    legacyPhpPath: '/increase-authorised-share-capital.php',
    title: 'Increase Authorised Share Capital',
    shortTitle: 'Increase Share Capital',
    categoryId: 'company-changes',
    categoryTitle: 'Company Changes',
    statutoryAuthority: 'Registrar of Companies (MCA)',
    typicalTimeline: '5 – 8 Working Days',
    summary:
      'Amend your company’s Capital Clause and file Form SH-7 prior to issuing fresh equity shares or onboarding investors.',
    overview: [
      'Before allotting new shares beyond the existing ceiling in your Memorandum of Association, a company must raise its Authorised Share Capital via shareholder resolution and Form SH-7.',
    ],
    applicability: ['Startups raising investment rounds or companies issuing bonus/rights shares'],
    documentsRequired: ['Current MOA & AOA', 'Board & EGM Resolutions', 'Director DSC'],
    processSteps: [
      { title: 'AOA Check & Resolutions', detail: 'Verify AOA authorization and pass Board & EGM Ordinary/Special Resolutions.' },
      { title: 'Form SH-7 Filing', detail: 'Pay requisite ROC stamp duty/fees and file Form SH-7 with altered MOA.' },
    ],
    deliverables: ['Approved Form SH-7 Receipt', 'Amended Capital Clause MOA'],
    faqs: [
      {
        question: 'Is MGT-14 also required along with SH-7?',
        answer: 'If alteration requires a Special Resolution (such as amending AOA alongside), MGT-14 is filed prior to SH-7.',
      },
    ],
  },
  {
    slug: 'appointment-and-resignation-of-directors',
    legacyPhpPath: '/appointment-resignation-of-directors-by-board.php',
    title: 'Appointment & Resignation of Directors',
    shortTitle: 'Director Changes',
    categoryId: 'company-changes',
    categoryTitle: 'Company Changes',
    statutoryAuthority: 'Registrar of Companies (MCA)',
    typicalTimeline: '3 – 6 Working Days',
    summary:
      'File Form DIR-12 and DIR-11 seamlessly for onboarding new directors, regularizing additional directors, or recording resignations.',
    overview: [
      'Any change in the Board of Directors must be recorded via Board/Shareholder resolutions and notified to the Registrar of Companies within 30 days through Form DIR-12.',
    ],
    applicability: ['Companies onboarding co-founders/directors or processing director exits'],
    documentsRequired: ['Incoming director DIN, DSC, DIR-2 consent & MBP-1', 'Resignation letter & acknowledgement (for exits)'],
    processSteps: [
      { title: 'Consent & Board Resolution', detail: 'Prepare DIR-2 consent, MBP-1 disclosure, or resignation acceptance resolution.' },
      { title: 'DIR-12 Filing', detail: 'File Form DIR-12 within 30 days to update MCA signatory records.' },
    ],
    deliverables: ['Filed Form DIR-12 Receipt', 'Updated MCA Signatory List'],
    faqs: [
      {
        question: 'Can a person without a DIN be appointed as a director?',
        answer: 'No. An active DIN (or SPICe+ allotment at incorporation) is mandatory before appointing a director via DIR-12.',
      },
    ],
  },
  {
    slug: 'company-and-opc-closure',
    legacyPhpPath: '/one-person-company-colsure.php',
    title: 'Company, OPC & LLP Closure (Strike Off)',
    shortTitle: 'Company & LLP Closure',
    categoryId: 'company-changes',
    categoryTitle: 'Company Changes',
    statutoryAuthority: 'Registrar of Companies (C-PACE / MCA)',
    typicalTimeline: '3 – 6 Months (ROC Strike Off)',
    summary:
      'Close inactive Private Limited Companies, OPCs, or LLPs cleanly via Form STK-2 / Form 24 so directors avoid recurring compliance penalties.',
    overview: [
      'Leaving an inactive company or LLP open without filing annual returns leads to accumulating daily penalties and potential director disqualification. Voluntary strike-off under Section 248 cleanly closes the entity.',
    ],
    applicability: ['Inoperative companies/LLPs with zero assets, zero liabilities, and closed bank accounts'],
    documentsRequired: ['Statement of Accounts (certified by CA, within 30 days)', 'Bank Account Closure Letter', 'Indemnity Bond (STK-3) & Affidavit (STK-4)'],
    processSteps: [
      { title: 'Pre-Closure Clearance', detail: 'Ensure pending overdue filings are cleared and corporate bank account is closed.' },
      { title: 'Resolutions & Affidavits', detail: 'Execute STK-3 Indemnity Bond, STK-4 Affidavit, and Special Resolution.' },
      { title: 'Form STK-2 / Form 24 Filing', detail: 'Submit strike-off application on MCA for gazette publication and dissolution.' },
    ],
    deliverables: ['Filed STK-2 / Form 24 Acknowledgement', 'Strike-Off Gazette Tracking'],
    faqs: [
      {
        question: 'Must the company bank account be closed before filing STK-2?',
        answer: 'Yes. The corporate bank account must have zero balance and be formally closed with a bank closure letter prior to strike-off.',
      },
    ],
  },
  {
    slug: 'esi-registration',
    legacyPhpPath: '/esi.php',
    title: 'Employee State Insurance (ESI) Registration',
    shortTitle: 'ESI Registration',
    categoryId: 'legal-documentation',
    categoryTitle: 'Legal Documentation',
    statutoryAuthority: 'Employees’ State Insurance Corporation (ESIC)',
    typicalTimeline: '5 – 8 Working Days',
    summary:
      'Mandatory ESIC employer registration for establishments employing 10 or more eligible workers, plus monthly ESI return support.',
    overview: [
      'Under the ESI Act, 1948, establishments employing 10 or more persons earning up to ₹21,000/month must register with ESIC to provide medical and cash benefits to employees.',
    ],
    applicability: ['Factories, offices, shops, and establishments meeting ESIC headcount thresholds'],
    documentsRequired: ['Entity PAN, COI/Registration, Bank Statement & Employee Roster', 'Director/Partner KYC & Address Proof'],
    processSteps: [
      { title: 'Employer Portal Registration', detail: 'Submit establishment details and employee wage roster on the ESIC Shram Suvidha portal.' },
      { title: '17-Digit ESI Code Allotment', detail: 'Receive official ESIC registration letter and employer code.' },
    ],
    deliverables: ['17-Digit ESIC Registration Code Letter', 'Employee Pehchan Card Guidance'],
    faqs: [
      {
        question: 'What is the employee wage ceiling for ESI coverage?',
        answer: 'Employees drawing gross wages up to ₹21,000 per month (₹25,000 for persons with disability) are covered under ESI.',
      },
    ],
  },
  {
    slug: 'provident-fund-registration',
    legacyPhpPath: '/pf.php',
    title: 'Employees’ Provident Fund (EPF) Registration',
    shortTitle: 'Provident Fund (EPF)',
    categoryId: 'legal-documentation',
    categoryTitle: 'Legal Documentation',
    statutoryAuthority: 'Employees’ Provident Fund Organisation (EPFO)',
    typicalTimeline: '5 – 8 Working Days',
    summary:
      'Seamless EPFO establishment registration via Shram Suvidha for organizations with 20+ employees or voluntary registration.',
    overview: [
      'Organizations employing 20 or more employees must register under the EPF & MP Act, 1952 (voluntary registration is also permitted for smaller teams seeking employee benefits or tender eligibility).',
    ],
    applicability: ['Establishments with 20+ staff or voluntary startups onboarding employee benefits'],
    documentsRequired: ['Entity PAN, COI/Deed, Bank Proof & Cancelled Cheque', 'Authorized Signatory DSC & KYC'],
    processSteps: [
      { title: 'Shram Suvidha Filing', detail: 'Complete EPFO employer application and attach DSC of authorized signatory.' },
      { title: 'PF Establishment Code', detail: 'Receive official EPF establishment code and monthly ECR filing readiness.' },
    ],
    deliverables: ['EPFO Establishment Code Letter', 'Monthly ECR Compliance Setup'],
    faqs: [
      {
        question: 'Can a company with fewer than 20 employees apply for PF voluntarily?',
        answer: 'Yes. Voluntary EPF registration is permitted with consent of the employer and majority of employees.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(categoryId: string): ServiceItem[] {
  return SERVICES.filter((s) => s.categoryId === categoryId);
}
