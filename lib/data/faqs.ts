export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string[];
}

export const FAQS: FAQItem[] = [
  {
    id: 'dsc-meaning',
    category: 'DSC & DIN',
    question: 'What is a DSC (Digital Signature Certificate)?',
    answer: [
      'A Digital Signature Certificate (DSC) is an electronic credential issued under Section 35 of the Information Technology Act that authenticates electronic records and statutory filings.',
      'Every e-Form and return prescribed under the Companies Act, 2013—including SPICe+, INC, AOC-4, and MGT-7—must be digitally signed by a director, manager, or authorized professional using a valid Class 3 DSC.',
    ],
  },
  {
    id: 'dsc-documents',
    category: 'DSC & DIN',
    question: 'What documents are required for obtaining a Digital Signature Certificate (DSC)?',
    answer: [
      'Applicant photograph (passport-size) and PAN Card copy (mandatory for Indian nationals).',
      'Self-attested identity proof: Income-Tax PAN, Passport, Driving Licence, Bank Passbook, or Post Office Identity Card.',
      'Self-attested address proof not older than 2 months: Passport, Aadhaar Card, Voter ID Card, Electricity Bill, Water Bill, or latest Telephone Bill.',
    ],
  },
  {
    id: 'dsc-info',
    category: 'DSC & DIN',
    question: 'What details are required from the applicant for a DSC application?',
    answer: [
      'Nationality and occupation category of the applicant (Self-Employed, Professional, Homemaker, Student, or Serviceman).',
      'Active mobile number and personal email ID for video verification and OTP authentication, along with landline number with STD code if applicable.',
    ],
  },
  {
    id: 'din-documents',
    category: 'DSC & DIN',
    question: 'What documents are required for obtaining a Director Identification Number (DIN)?',
    answer: [
      'Latest passport-size photograph in JPEG format.',
      'Self-attested proof of identity (PAN Card, Aadhaar Card, Passport, or Voter ID Card) clearly displaying the applicant’s date of birth.',
      'Self-attested proof of residence (Passport, Voter ID, Driving Licence, Electricity Bill, Telephone Bill, or Bank Statement not older than 2 months).',
    ],
  },
  {
    id: 'pvt-ltd-minimum',
    category: 'Company Registration',
    question: 'What are the minimum requirements to register a Private Limited Company in India?',
    answer: [
      'A Private Limited Company requires a minimum of 2 directors (at least one resident in India) and 2 shareholders. The same two individuals can serve as both directors and shareholders.',
      'By the Companies (Amendment) Act, 2015, there is no mandatory minimum paid-up capital requirement of ₹1 lakh; companies can be incorporated with any mutually decided authorised and paid-up capital.',
    ],
  },
  {
    id: 'gst-threshold',
    category: 'GST & Taxation',
    question: 'When is GST Registration mandatory for a business in India?',
    answer: [
      'GST registration is mandatory when aggregate annual turnover exceeds the statutory threshold (₹40 lakh for goods in most states; ₹20 lakh for services, and lower limits in specified special category states).',
      'It is also compulsory regardless of turnover for interstate taxable supplies, e-commerce sellers/operators, casual taxable persons, and businesses liable under reverse charge.',
    ],
  },
  {
    id: 'trademark-duration',
    category: 'Trademark & IP',
    question: 'How long does Trademark Registration take and when can I use the ™ symbol?',
    answer: [
      'Once Form TM-A is filed with the Trademark Registry and the acknowledgement number is generated (usually within 1–2 working days), you may immediately use the ™ symbol alongside your brand name or logo.',
      'Complete examination, Trademark Journal publication (4-month opposition window), and final registration certificate issuance typically take 6 to 12 months when unopposed.',
    ],
  },
  {
    id: 'annual-compliance',
    category: 'Business Compliance',
    question: 'Is annual ROC compliance mandatory even if a registered company has zero turnover?',
    answer: [
      'Yes. Every Private Limited Company, One Person Company (OPC), and LLP registered with the Ministry of Corporate Affairs (MCA) must file its statutory annual returns (such as AOC-4 and MGT-7/7A for companies, or Form 8 and Form 11 for LLPs) every financial year regardless of revenue or business activity.',
      'Missing statutory due dates attracts daily additional fees and can lead to director disqualification or strike-off proceedings.',
    ],
  },
];
