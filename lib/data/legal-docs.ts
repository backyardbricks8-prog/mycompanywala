export interface LegalDocumentTemplate {
  id: string;
  title: string;
  category: 'Affidavits' | 'Legal Notices' | 'Corporate & ROC Forms' | 'Applications' | 'Corporate Letters';
  legacyPath?: string;
  summary: string;
  whenUsed: string;
  keyElements: string[];
}

export interface AgreementTemplate {
  id: string;
  title: string;
  category: 'Entity & Governance' | 'Property & Commercial' | 'Employment & IP' | 'Finance & Lending';
  legacyPath?: string;
  summary: string;
  applicability: string;
  essentialClauses: string[];
}

export const LEGAL_DOCUMENTS: LegalDocumentTemplate[] = [
  {
    id: 'legal-notice-dues-recovery',
    title: 'Legal Notice for Recovery of Pending Dues',
    category: 'Legal Notices',
    legacyPath: '/legal-notice-for-dues-recovery.php',
    summary:
      'Formal statutory demand notice demanding unpaid commercial invoices, service fees, or outstanding receivables within a fixed cure period.',
    whenUsed: 'When B2B clients or debtors fail to clear overdue invoices despite written reminders.',
    keyElements: ['Invoice & PO schedule', 'Exact principal & interest claimed', '15–30 day statutory cure window', 'Jurisdiction clause'],
  },
  {
    id: 'cheque-bounce-notice',
    title: 'Cheque Bounce Notice Format (Section 138 NI Act)',
    category: 'Legal Notices',
    legacyPath: '/cheque-bounce-notice-format.php',
    summary:
      'Mandatory legal demand notice under Section 138 of the Negotiable Instruments Act following cheque dishonour.',
    whenUsed: 'Must be dispatched within 30 days of receiving the bank Cheque Return Memo.',
    keyElements: ['Cheque number & dishonour date', 'Bank Return Memo reference', '15-day payment demand window'],
  },
  {
    id: 'breach-of-contract-notice',
    title: 'Legal Notice for Breach of Contract',
    category: 'Legal Notices',
    legacyPath: '/breach-of-contract-notice-format.php',
    summary:
      'Formal notice citing violated contractual covenants, demanding specific performance or damages before initiating litigation.',
    whenUsed: 'Upon material non-performance of vendor, supply, or service agreements.',
    keyElements: ['Breached agreement clause citations', 'Evidence of default', 'Remedy or termination demand'],
  },
  {
    id: 'security-deposit-refund-notice',
    title: 'Legal Notice for Security Deposit Refund',
    category: 'Legal Notices',
    legacyPath: '/security-deposit-refund-legal-notice.php',
    summary:
      'Demand notice issued by outgoing tenants against landlords withholding refundable lease security deposits.',
    whenUsed: 'When premises have been vacated peacefully and security deposit remains unpaid.',
    keyElements: ['Lease deed reference', 'Handover date & keys receipt', 'Deduction reconciliation'],
  },
  {
    id: 'delay-of-possession-notice',
    title: 'Delay of Possession Legal Notice',
    category: 'Legal Notices',
    legacyPath: '/delay-of-possession-legal-notice.php',
    summary:
      'Statutory notice to real estate developers for delayed handover of residential or commercial property.',
    whenUsed: 'Prior to approaching RERA or Consumer Disputes Redressal Commissions.',
    keyElements: ['Builder-Buyer Agreement dates', 'Payment receipts', 'Interest / compensation demand'],
  },
  {
    id: 'moa-aoa-formats',
    title: 'MOA & AOA Statutory Formats',
    category: 'Corporate & ROC Forms',
    legacyPath: '/moa-aoa-formats.php',
    summary:
      'Draft Memorandum of Association (Table A) and Articles of Association (Table F) tailored to business objects and governance rules.',
    whenUsed: 'During Private Limited, OPC, Public Limited, or Section 8 incorporation and object alterations.',
    keyElements: ['Main & Ancillary Object Clauses', 'Authorised Share Capital', 'Share transfer & Board powers'],
  },
  {
    id: 'roc-forms-pack',
    title: 'ROC Compliance Forms & Resolutions Pack',
    category: 'Corporate & ROC Forms',
    legacyPath: '/roc-forms.php',
    summary:
      'Structured templates for Notice of EGM, Appointment of First Auditor, Appointment of Director, and Share Capital Increase.',
    whenUsed: 'For routine and event-based Secretarial and MCA compliance filings.',
    keyElements: ['Board & EGM Notices', 'Explanatory Statements (Sec 102)', 'Certified True Copy Resolutions'],
  },
  {
    id: 'trademark-forms-pack',
    title: 'Trademark Forms & Authorization (TM-48 / User Affidavit)',
    category: 'Corporate & ROC Forms',
    legacyPath: '/trademark-forms.php',
    summary:
      'Standardized Trademark Power of Attorney (Form TM-48) and Prior User Affidavit packages for IP India filings.',
    whenUsed: 'Required alongside TM-A, TM-O, and TM-R filings with the Trade Marks Registry.',
    keyElements: ['Applicant verification', 'Date of first commercial use', 'Documentary annexures list'],
  },
  {
    id: 'no-objection-certificate',
    title: 'No Objection Certificate (NOC) for Registered Office',
    category: 'Corporate Letters',
    legacyPath: '/noc.php',
    summary:
      'Property owner consent format authorizing a company, LLP, or proprietorship to use premises as its registered/business address.',
    whenUsed: 'Mandatory attachment for SPICe+, FiLLiP, GST REG-01, and INC-22 filings.',
    keyElements: ['Owner full name & address', 'Premises description', 'Unconditional consent clause'],
  },
  {
    id: 'auditor-consent-appointment',
    title: 'Auditor Consent, Certificate & Appointment Letter',
    category: 'Corporate Letters',
    legacyPath: '/auditor-consent-certificate.php',
    summary:
      'Statutory consent under Section 139(1) and appointment letter templates for onboarding a company’s statutory auditor.',
    whenUsed: 'Within 30 days of incorporation (ADT-1) or at Annual General Meetings.',
    keyElements: ['Eligibility confirmation u/s 141', 'Firm Registration Number', 'Tenure & remuneration'],
  },
  {
    id: 'hr-appointment-resignation',
    title: 'Appointment Letter & Resignation Acceptance Formats',
    category: 'Corporate Letters',
    legacyPath: '/appointment-letter-format.php',
    summary:
      'Standardized HR employment appointment, probation, confidentiality, and resignation relieving documentation.',
    whenUsed: 'Onboarding new employees or formalizing clean offboarding.',
    keyElements: ['Designation & compensation', 'Notice period & IP assignment', 'Non-solicitation terms'],
  },
  {
    id: 'trade-license-gap-affidavits',
    title: 'Corporate, Trade License & General Sworn Affidavits',
    category: 'Affidavits',
    legacyPath: '/trade-license-affidavit.php',
    summary:
      'Legally formatted sworn affidavits covering trade licenses, signature change declarations, property wills, and KYC declarations.',
    whenUsed: 'For municipal licensing, banking verification, passport/PAN corrections, and statutory filings.',
    keyElements: ['Deponent verification clause', 'Non-judicial stamp paper execution', 'Notarial attestation block'],
  },
  {
    id: 'section-8-ibc-demand-notice',
    title: 'IBC Section 8 Demand Notice & RTI Applications',
    category: 'Applications',
    summary:
      'Structured statutory applications including Insolvency & Bankruptcy Code demand notices and Right to Information filings.',
    whenUsed: 'Operational creditor recovery notices or statutory information requests.',
    keyElements: ['Form 3 / Form 4 particulars', 'Supporting debt records', 'Statutory verification'],
  },
];

export const AGREEMENTS: AgreementTemplate[] = [
  {
    id: 'llp-agreement',
    title: 'Limited Liability Partnership (LLP) Agreement',
    category: 'Entity & Governance',
    legacyPath: '/llp-agreement.php',
    summary:
      'Comprehensive charter governing partner capital contributions, profit/loss sharing, management rights, admission, and retirement.',
    applicability: 'Mandatory to be executed and filed via MCA Form 3 within 30 days of LLP incorporation.',
    essentialClauses: [
      'Capital contribution & interest on capital',
      'Profit & loss sharing ratio',
      'Designated Partners’ powers & remuneration',
      'Admission, retirement, expulsion & arbitration',
    ],
  },
  {
    id: 'partnership-deed',
    title: 'Partnership Firm Deed',
    category: 'Entity & Governance',
    legacyPath: '/partnership-deed.php',
    summary:
      'Legally enforceable partnership contract under the Indian Partnership Act, 1932 defining firm operations and partner rights.',
    applicability: 'Essential for opening a Partnership bank account, obtaining Firm PAN, and registering with the Registrar of Firms.',
    essentialClauses: [
      'Firm name, duration & principal office',
      'Working partner remuneration & drawings',
      'Bank operation signatories',
      'Dissolution & goodwill valuation',
    ],
  },
  {
    id: 'founders-shareholders-agreement',
    title: 'Founders’ & Shareholders’ Agreement (SHA)',
    category: 'Entity & Governance',
    summary:
      'Custom governance contract regulating equity vesting, lock-in periods, tag-along/drag-along rights, and deadlock resolution.',
    applicability: 'Recommended for all multi-founder Private Limited startups prior to or alongside fundraising.',
    essentialClauses: [
      '4-year vesting & 1-year cliff schedule',
      'Good leaver / bad leaver buyback terms',
      'Right of First Refusal (ROFR) & pre-emptive rights',
      'IP assignment to the corporate entity',
    ],
  },
  {
    id: 'rent-lease-agreement',
    title: 'Commercial Rent & Lease Agreement',
    category: 'Property & Commercial',
    legacyPath: '/rent-lease-agreement.php',
    summary:
      'Balanced commercial or office lease agreement compliant with registration requirements for GST, MCA registered office, and banking.',
    applicability: 'Office spaces, retail outlets, warehouses, and registered office premises.',
    essentialClauses: [
      'Lease tenure, lock-in & annual escalation',
      'Security deposit & refund timeline',
      'Maintenance, electricity & municipal tax split',
      'Authorization for GST / MCA registered office usage',
    ],
  },
  {
    id: 'loan-agreement',
    title: 'Corporate & Business Loan Agreement',
    category: 'Finance & Lending',
    legacyPath: '/loan-agreement-with-bank-application.php',
    summary:
      'Structured lending contract documenting principal disbursement, interest schedule, repayment tenure, and default remedies.',
    applicability: 'Inter-corporate deposits, director/promoter unsecured loans, or private working capital facilities.',
    essentialClauses: [
      'Principal, interest rate & amortization schedule',
      'Events of default & acceleration',
      'Security / personal guarantee terms',
      'Governing law & dispute resolution',
    ],
  },
  {
    id: 'nda-service-agreement',
    title: 'Non-Disclosure (NDA) & Master Service Agreement',
    category: 'Employment & IP',
    summary:
      'Protect proprietary software, client lists, pricing, and trade secrets with mutual or one-way NDAs and Master Service Agreements.',
    applicability: 'Client engagements, vendor onboarding, agencies, and technology outsourcing.',
    essentialClauses: [
      'Definition & exclusions of Confidential Information',
      'Work-for-hire & Intellectual Property ownership',
      'Limitation of liability & indemnity',
      'Non-solicitation & survival duration',
    ],
  },
];
