export interface Testimonial {
  name: string;
  quote: string;
  context: string;
}

export const SITE_INFO = {
  brandName: 'MyCompanyWala',
  legalEntity: 'My Companywala Services Private Limited',
  tagline: 'India’s Business Registration & Corporate Compliance Advisory',
  phoneDisplay: '+91 7703833927',
  phoneHref: 'tel:+917703833927',
  secondaryPhoneDisplay: '+91 9873705725',
  secondaryPhoneHref: 'tel:+919873705725',
  email: 'info@mycompanywala.com',
  emailHref: 'mailto:info@mycompanywala.com',
  whatsappUrl:
    'https://api.whatsapp.com/send?phone=+917703833927&text=Hii,Mycompanywala Team..',
  headOffice: 'Office No. 4, Street No. 3, Pratap Nagar, New Delhi – 110007',
  branches: 'Janakpuri and Faridabad',
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7001.416046493026!2d77.19288749443109!3d28.66845988473173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d05e91f7ce0e1%3A0x7bde4dbc667c214e!2sMy%20Companywala%20Services%20Private%20Limited!5e0!3m2!1sen!2sin!4v1576934364506!5m2!1sen!2sin',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=My+Companywala+Services+Private+Limited+Pratap+Nagar+New+Delhi+110007',
  social: {
    facebook: 'https://www.facebook.com/My-Company-Wala-255876958220322/',
    twitter: 'https://twitter.com/companywala',
    instagram: 'https://www.instagram.com/my_companywala/',
    youtube: 'https://www.youtube.com/channel/UC9GJIi-ZailAmcpQvCm02mA',
  },
  verifiedExperienceYears: 10,
};

export const VERIFIED_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Namit Jain',
    context: 'Corporate & Business Advisory',
    quote:
      'Vishal and his team are thorough professionals who ensure timely delivery. What sets MyCompanyWala apart is their consultative approach and practical guidance across our business matters.',
  },
  {
    name: 'Piyush Jain',
    context: 'Company Registration',
    quote:
      'Clear explanation of the entire registration process upfront with transparent pricing. My company was registered smoothly and every post-incorporation question was answered promptly.',
  },
  {
    name: 'Sharada Arora',
    context: 'Online Incorporation',
    quote:
      'I never expected an online registration procedure to be this straightforward. My company was incorporated quickly, and the team remained responsive to every regulatory question.',
  },
  {
    name: 'Ishita',
    context: 'Business Setup & Return Filing',
    quote:
      'Dependable turnaround, thoughtful guidance to start my business, and proactive follow-ups on statutory return filings that helped us avoid penalties and save money.',
  },
];

export const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Professional Guidance',
    description:
      'Every engagement begins with structured legal and tax clarity—helping founders choose the right entity structure, trademark class, or compliance route before filing.',
  },
  {
    index: '02',
    title: 'Responsive Support',
    description:
      'Dedicated advisory assistance via phone, WhatsApp, and email so urgent statutory queries, ROC notices, and examination reports are addressed without delay.',
  },
  {
    index: '03',
    title: 'Transparent Pricing',
    description:
      'Clear fee breakdowns separating government filing charges from professional fees upfront, with zero hidden surprises or unexpected add-ons.',
  },
  {
    index: '04',
    title: 'Time-Efficient Process',
    description:
      'Streamlined document checklists, digital workflows, and proactive MCA, GST, and IP India portal tracking designed to honour delivery timelines.',
  },
  {
    index: '05',
    title: 'Experienced Team',
    description:
      'Backed by over 10+ years of practical experience handling company incorporations, ROC filings, indirect taxation, and intellectual property matters across India.',
  },
  {
    index: '06',
    title: 'Confidential Handling',
    description:
      'Strict confidentiality standards for promoter KYC documents, financial ledgers, cap tables, commercial agreements, and trademark strategy.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Your Enquiry',
    description:
      'Share your business objective or compliance requirement through our enquiry form, phone line, or WhatsApp desk.',
  },
  {
    step: '02',
    title: 'Discuss Your Requirements',
    description:
      'Speak with a specialist to confirm entity eligibility, government fee structure, statutory timelines, and document checklists.',
  },
  {
    step: '03',
    title: 'Documentation & Processing',
    description:
      'Our team prepares, verifies, and files your MCA, GST, Income Tax, FSSAI, or Trademark applications accurately on official portals.',
  },
  {
    step: '04',
    title: 'Service Completion',
    description:
      'Receive your Certificate of Incorporation, registration certificate, filed acknowledgements, and ongoing compliance calendar.',
  },
];
