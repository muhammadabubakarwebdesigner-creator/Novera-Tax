export type ServiceGroupId =
  | 'before-you-start'
  | 'set-up'
  | 'every-year'
  | 'bookkeeping'
  | 'ongoing'
  | 'us-expats'
  | 'when-needed'
  | 'advisory';

export type ServiceLayoutVariant =
  | 'architectural-split'
  | 'editorial-blueprint'
  | 'structured-ledger'
  | 'cross-border-brief';

export interface ServiceItem {
  slug: string;
  name: string;
  description: string;
  groupId: ServiceGroupId;
  stageLabel: string;
  codeLabel: string;
  layoutVariant: ServiceLayoutVariant;
  keyElements: string[];
  metaDescription: string;
}

export interface ServiceGroup {
  id: ServiceGroupId;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'before-you-start',
    number: '01',
    title: 'Before you start',
    shortLabel: 'Before you start',
    summary:
      'Decide whether a U.S. company suits your business, LLC or corporation, and which state fits your situation.',
  },
  {
    id: 'set-up',
    number: '02',
    title: 'Set-up',
    shortLabel: 'Set-up',
    summary:
      'State formation filings, federal EIN from the IRS, and document preparation for U.S. banks and payment processors.',
  },
  {
    id: 'every-year',
    number: '03',
    title: 'Every year',
    shortLabel: 'Every year',
    summary:
      'Annual IRS filings including Form 5472 with pro forma Form 1120, state reports, and corporate or partnership returns.',
  },
  {
    id: 'bookkeeping',
    number: '04',
    title: 'Bookkeeping',
    shortLabel: 'Bookkeeping',
    summary:
      'QuickBooks Online set-up, monthly reconciliation, readable financial reports, catch-up work, and year-end tax records.',
  },
  {
    id: 'ongoing',
    number: '05',
    title: 'Ongoing',
    shortLabel: 'Ongoing',
    summary:
      'Guidance on when selling into U.S. states creates a sales tax registration duty, and help registering.',
  },
  {
    id: 'us-expats',
    number: '06',
    title: 'U.S. expats',
    shortLabel: 'U.S. expats',
    summary:
      'Form 1040 expat tax returns, FBAR and Form 8938 account reporting, Form 5471, and prior-year catch-up filings.',
  },
  {
    id: 'when-needed',
    number: '07',
    title: 'When needed',
    shortLabel: 'When needed',
    summary:
      'ITIN application support when required, clean-up of missed Form 5472 filings, and proper company dissolution.',
  },
  {
    id: 'advisory',
    number: '08',
    title: 'Advisory',
    shortLabel: 'Advisory',
    summary:
      'CPA advice on entity structure, owner pay and distributions, tax planning, and IRS notices.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'structure-consultation',
    name: 'Structure consultation',
    description:
      'Whether a U.S. company suits your business, LLC or corporation, and which state (Wyoming, Delaware, Texas or another) fits your situation',
    groupId: 'before-you-start',
    stageLabel: 'Before you start',
    codeLabel: 'Entity & State Review',
    layoutVariant: 'architectural-split',
    keyElements: [
      'Suitability of a U.S. company',
      'LLC or corporation comparison',
      'State selection (Wyoming, Delaware, Texas or another)',
    ],
    metaDescription:
      'Structure consultation at Novera Tax: whether a U.S. company suits your business, LLC or corporation, and which state fits your situation.',
  },
  {
    slug: 'company-formation',
    name: 'Company formation',
    description:
      'Articles filed with the state, registered agent arranged, operating agreement prepared',
    groupId: 'set-up',
    stageLabel: 'Set-up',
    codeLabel: 'State Formation',
    layoutVariant: 'editorial-blueprint',
    keyElements: [
      'Articles filed with the state',
      'Registered agent arranged',
      'Operating agreement prepared',
    ],
    metaDescription:
      'Company formation at Novera Tax: articles filed with the state, registered agent arranged, and operating agreement prepared.',
  },
  {
    slug: 'ein-from-the-irs',
    name: 'EIN from the IRS',
    description:
      'Federal tax ID obtained for owners with no U.S. Social Security number',
    groupId: 'set-up',
    stageLabel: 'Set-up',
    codeLabel: 'Federal Tax ID',
    layoutVariant: 'cross-border-brief',
    keyElements: [
      'Federal tax ID obtained from the IRS',
      'Prepared for owners with no U.S. Social Security number',
    ],
    metaDescription:
      'EIN from the IRS through Novera Tax: federal tax ID obtained for owners with no U.S. Social Security number.',
  },
  {
    slug: 'getting-paid-guidance',
    name: 'Getting-paid guidance',
    description:
      'What U.S. banks and payment processors ask from foreign owners, and the documents to have ready',
    groupId: 'set-up',
    stageLabel: 'Set-up',
    codeLabel: 'Banking & Processors',
    layoutVariant: 'structured-ledger',
    keyElements: [
      'What U.S. banks ask from foreign owners',
      'What payment processors ask from foreign owners',
      'The documents to have ready',
    ],
    metaDescription:
      'Getting-paid guidance at Novera Tax: what U.S. banks and payment processors ask from foreign owners, and the documents to have ready.',
  },
  {
    slug: 'form-5472-pro-forma-1120',
    name: 'Form 5472 and pro forma Form 1120',
    description:
      'The required IRS filing for foreign-owned single-member LLCs, prepared and filed by a CPA',
    groupId: 'every-year',
    stageLabel: 'Every year',
    codeLabel: 'Form 5472 / 1120',
    layoutVariant: 'architectural-split',
    keyElements: [
      'Form 5472 and pro forma Form 1120',
      'For foreign-owned single-member LLCs',
      'Prepared and filed by a CPA',
    ],
    metaDescription:
      'Form 5472 and pro forma Form 1120 at Novera Tax: the required IRS filing for foreign-owned single-member LLCs, prepared and filed by a CPA.',
  },
  {
    slug: 'state-compliance',
    name: 'State compliance',
    description:
      'Annual reports, franchise tax filings and registered agent renewal tracked so nothing lapses',
    groupId: 'every-year',
    stageLabel: 'Every year',
    codeLabel: 'State Filings',
    layoutVariant: 'editorial-blueprint',
    keyElements: [
      'Annual reports',
      'Franchise tax filings',
      'Registered agent renewal tracked',
    ],
    metaDescription:
      'State compliance at Novera Tax: annual reports, franchise tax filings and registered agent renewal tracked so nothing lapses.',
  },
  {
    slug: 'corporate-partnership-compliance',
    name: 'Corporate and partnership compliance',
    description:
      'Federal returns for C corporations, S corporations, partnerships and multi-member LLCs (Forms 1120, 1120-S and 1065) with owner Schedules K-1, and owner returns where the U.S. requires one',
    groupId: 'every-year',
    stageLabel: 'Every year',
    codeLabel: 'Forms 1120 / 1120-S / 1065',
    layoutVariant: 'structured-ledger',
    keyElements: [
      'C corporations, S corporations, partnerships and multi-member LLCs',
      'Forms 1120, 1120-S and 1065 with owner Schedules K-1',
      'Owner returns where the U.S. requires one',
    ],
    metaDescription:
      'Corporate and partnership compliance at Novera Tax: Forms 1120, 1120-S and 1065 with owner Schedules K-1, and owner returns where required.',
  },
  {
    slug: 'quickbooks-online-setup',
    name: 'QuickBooks Online set-up',
    description:
      'Your company file, chart of accounts and bank and payment-processor feeds set up correctly from day one',
    groupId: 'bookkeeping',
    stageLabel: 'Bookkeeping',
    codeLabel: 'QuickBooks Online',
    layoutVariant: 'structured-ledger',
    keyElements: [
      'Company file set up',
      'Chart of accounts configured',
      'Bank and payment-processor feeds connected',
    ],
    metaDescription:
      'QuickBooks Online set-up at Novera Tax: company file, chart of accounts and bank and payment-processor feeds set up correctly from day one.',
  },
  {
    slug: 'monthly-bookkeeping',
    name: 'Monthly bookkeeping',
    description:
      'Transactions recorded and accounts reconciled every month by a Certified QuickBooks ProAdvisor',
    groupId: 'bookkeeping',
    stageLabel: 'Bookkeeping',
    codeLabel: 'Monthly Reconciliation',
    layoutVariant: 'architectural-split',
    keyElements: [
      'Transactions recorded every month',
      'Accounts reconciled every month',
      'Handled by a Certified QuickBooks ProAdvisor',
    ],
    metaDescription:
      'Monthly bookkeeping at Novera Tax: transactions recorded and accounts reconciled every month by a Certified QuickBooks ProAdvisor.',
  },
  {
    slug: 'monthly-reports',
    name: 'Monthly reports',
    description:
      'Profit and loss and balance sheet you can read, so you know how the business is doing',
    groupId: 'bookkeeping',
    stageLabel: 'Bookkeeping',
    codeLabel: 'Financial Statements',
    layoutVariant: 'editorial-blueprint',
    keyElements: [
      'Readable profit and loss statement',
      'Readable balance sheet',
    ],
    metaDescription:
      'Monthly reports at Novera Tax: profit and loss and balance sheet you can read, so you know how the business is doing.',
  },
  {
    slug: 'catch-up-clean-up',
    name: 'Catch-up and clean-up',
    description:
      'Months or years of unrecorded or messy books brought up to date',
    groupId: 'bookkeeping',
    stageLabel: 'Bookkeeping',
    codeLabel: 'Historical Books',
    layoutVariant: 'cross-border-brief',
    keyElements: [
      'Unrecorded months or years organized',
      'Messy books brought up to date',
    ],
    metaDescription:
      'Catch-up and clean-up bookkeeping at Novera Tax: months or years of unrecorded or messy books brought up to date.',
  },
  {
    slug: 'year-end-books-for-tax',
    name: 'Year-end books for tax',
    description:
      'Clean records handed straight to the same CPA who files your returns',
    groupId: 'bookkeeping',
    stageLabel: 'Bookkeeping',
    codeLabel: 'Tax-Ready Records',
    layoutVariant: 'structured-ledger',
    keyElements: [
      'Clean year-end accounting records',
      'Handed straight to the same CPA who files your returns',
    ],
    metaDescription:
      'Year-end books for tax at Novera Tax: clean records handed straight to the same CPA who files your returns.',
  },
  {
    slug: 'sales-tax-guidance-ecommerce',
    name: 'Sales tax guidance for e-commerce',
    description:
      'When selling into U.S. states creates a registration duty, and help registering',
    groupId: 'ongoing',
    stageLabel: 'Ongoing',
    codeLabel: 'Multi-State Sales Tax',
    layoutVariant: 'cross-border-brief',
    keyElements: [
      'When selling into U.S. states creates a registration duty',
      'Help registering where required',
    ],
    metaDescription:
      'Sales tax guidance for e-commerce at Novera Tax: when selling into U.S. states creates a registration duty, and help registering.',
  },
  {
    slug: 'expat-tax-returns',
    name: 'Expat tax returns',
    description:
      'Form 1040 for U.S. citizens and green card holders living abroad, with the foreign earned income exclusion or foreign tax credit, whichever leaves you better off',
    groupId: 'us-expats',
    stageLabel: 'U.S. expats',
    codeLabel: 'Form 1040',
    layoutVariant: 'architectural-split',
    keyElements: [
      'Form 1040 for U.S. citizens and green card holders abroad',
      'Foreign earned income exclusion or foreign tax credit',
    ],
    metaDescription:
      'Expat tax returns at Novera Tax: Form 1040 for U.S. citizens and green card holders living abroad, with foreign earned income exclusion or foreign tax credit.',
  },
  {
    slug: 'foreign-account-reporting',
    name: 'Foreign account reporting',
    description:
      'FBAR and Form 8938 for bank and financial accounts held outside the U.S.',
    groupId: 'us-expats',
    stageLabel: 'U.S. expats',
    codeLabel: 'FBAR / Form 8938',
    layoutVariant: 'structured-ledger',
    keyElements: [
      'FBAR reporting',
      'Form 8938 reporting',
      'Bank and financial accounts held outside the U.S.',
    ],
    metaDescription:
      'Foreign account reporting at Novera Tax: FBAR and Form 8938 for bank and financial accounts held outside the U.S.',
  },
  {
    slug: 'foreign-company-reporting',
    name: 'Foreign company reporting',
    description:
      'Form 5471 for U.S. persons who own shares in a company outside the U.S.',
    groupId: 'us-expats',
    stageLabel: 'U.S. expats',
    codeLabel: 'Form 5471',
    layoutVariant: 'editorial-blueprint',
    keyElements: [
      'Form 5471 preparation',
      'For U.S. persons owning shares in a company outside the U.S.',
    ],
    metaDescription:
      'Foreign company reporting at Novera Tax: Form 5471 for U.S. persons who own shares in a company outside the U.S.',
  },
  {
    slug: 'catch-up-filing',
    name: 'Catch-up filing',
    description:
      'Returns and account reports for earlier years that were missed',
    groupId: 'us-expats',
    stageLabel: 'U.S. expats',
    codeLabel: 'Prior-Year Returns',
    layoutVariant: 'cross-border-brief',
    keyElements: [
      'Missed returns for earlier years',
      'Account reports for earlier years',
    ],
    metaDescription:
      'Catch-up filing at Novera Tax: returns and account reports for earlier years that were missed.',
  },
  {
    slug: 'itin-application-support',
    name: 'ITIN application support',
    description: 'Help applying when a real filing requirement exists',
    groupId: 'when-needed',
    stageLabel: 'When needed',
    codeLabel: 'Taxpayer Identification',
    layoutVariant: 'editorial-blueprint',
    keyElements: [
      'Application support for Individual Taxpayer Identification Number',
      'Prepared when a real filing requirement exists',
    ],
    metaDescription:
      'ITIN application support at Novera Tax: help applying when a real filing requirement exists.',
  },
  {
    slug: 'clean-up-missed-filings',
    name: 'Clean-up of missed filings',
    description:
      'Late Form 5472 and other back filings for companies formed elsewhere and left unattended',
    groupId: 'when-needed',
    stageLabel: 'When needed',
    codeLabel: 'Back Filings',
    layoutVariant: 'architectural-split',
    keyElements: [
      'Late Form 5472 filings',
      'Other back filings for companies formed elsewhere and left unattended',
    ],
    metaDescription:
      'Clean-up of missed filings at Novera Tax: late Form 5472 and other back filings for companies formed elsewhere and left unattended.',
  },
  {
    slug: 'closing-a-company',
    name: 'Closing a company',
    description:
      'Proper dissolution and final filings, so penalties do not keep building',
    groupId: 'when-needed',
    stageLabel: 'When needed',
    codeLabel: 'Dissolution & Final Filings',
    layoutVariant: 'cross-border-brief',
    keyElements: [
      'Proper company dissolution',
      'Final filings so penalties do not keep building',
    ],
    metaDescription:
      'Closing a company at Novera Tax: proper dissolution and final filings, so penalties do not keep building.',
  },
  {
    slug: 'corporate-partnership-consulting',
    name: 'Corporate and partnership consulting',
    description:
      'Advice from a CPA on choosing and changing entity structure, owner pay and distributions, tax planning, and IRS notices',
    groupId: 'advisory',
    stageLabel: 'Advisory',
    codeLabel: 'CPA Advisory',
    layoutVariant: 'structured-ledger',
    keyElements: [
      'Choosing and changing entity structure',
      'Owner pay and distributions',
      'Tax planning and IRS notices',
    ],
    metaDescription:
      'Corporate and partnership consulting at Novera Tax: advice from a CPA on entity structure, owner pay and distributions, tax planning, and IRS notices.',
  },
];

export const SERVICES_BY_SLUG = new Map<string, ServiceItem>(
  SERVICES.map((service) => [service.slug, service])
);

export function getServicesByGroup(groupId: ServiceGroupId): ServiceItem[] {
  return SERVICES.filter((service) => service.groupId === groupId);
}

export function getServiceGroup(groupId: ServiceGroupId): ServiceGroup {
  return SERVICE_GROUPS.find((g) => g.id === groupId)!;
}

export const HOME_CONTENT = {
  headline: 'Your U.S. company, set up and kept compliant by a licensed U.S. CPA.',
  subHeadline:
    'For e-commerce sellers, freelancers and IT professionals outside the United States who want a real U.S. company, not just a certificate.',
  intro:
    'Forming a U.S. LLC takes a day. Keeping it out of trouble with the IRS takes someone who knows the rules. Most online formation sites stop once your company is registered, and many foreign owners only learn about their annual IRS filing when a $25,000 penalty notice arrives. We do it differently. Your company is set up and looked after by Yasir Riaz, a Texas-licensed Certified Public Accountant with seven years at a Big Four accounting firm in Houston, who works with non-U.S. owners of U.S. companies every day. You get one person who forms the company, files what the IRS requires each year, and answers your questions in plain language, in English or Urdu.',
  cta: 'Book a free consultation',
};

export const TRUST_INDICATORS = [
  {
    label: 'Texas CPA License No. 101630',
    detail: 'Publicly verifiable on the Texas State Board website',
  },
  {
    label: 'Big Four Experience',
    detail: 'Seven years in Houston, left as Manager',
  },
  {
    label: 'IRS Registered Preparer',
    detail: 'Active PTIN & Certified QuickBooks ProAdvisor',
  },
  {
    label: 'English & Urdu',
    detail: 'Clear answers across Dallas and Pakistan time zones',
  },
];

export const WHO_WE_HELP_CARDS = [
  {
    id: 'ecommerce',
    title: 'E-commerce sellers',
    description:
      'Amazon, Shopify and other online sellers needing U.S. formation, sales tax guidance, and annual IRS compliance.',
    linkTo: '/services/sales-tax-guidance-ecommerce',
  },
  {
    id: 'freelancers',
    title: 'Freelancers and IT professionals',
    description:
      'Software developers, agencies, and SaaS founders billing U.S. clients or working with U.S. platforms and payment processors.',
    linkTo: '/services/getting-paid-guidance',
  },
  {
    id: 'foreign-owners',
    title: 'Foreign owners of U.S. companies',
    description:
      'Non-U.S. owners who need an EIN without an SSN, Form 5472 with pro forma Form 1120, state renewals, and clean books.',
    linkTo: '/services/form-5472-pro-forma-1120',
  },
  {
    id: 'us-expats',
    title: 'U.S. expats',
    description:
      'U.S. citizens and green card holders living abroad needing Form 1040 returns, FBAR, Form 8938, and Form 5471 filings.',
    linkTo: '/services/expat-tax-returns',
  },
];

export const CLIENT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Structure consultation',
    description:
      'Review whether a U.S. company suits your business, LLC or corporation, and which state fits your situation.',
  },
  {
    step: '02',
    title: 'Formation & IRS EIN',
    description:
      'File state articles, arrange a registered agent, prepare your operating agreement, and obtain a federal EIN.',
  },
  {
    step: '03',
    title: 'Bookkeeping & reports',
    description:
      'Set up QuickBooks Online from day one with monthly reconciliation and readable profit and loss and balance sheet reports.',
  },
  {
    step: '04',
    title: 'Annual IRS & state filings',
    description:
      'File Form 5472 with pro forma Form 1120, corporate or partnership returns, and state renewals with the same CPA.',
  },
];

export const WHY_CHOOSE_US_POINTS = [
  {
    number: '1',
    title: 'A licensed CPA, by name.',
    description:
      "You know exactly who is responsible for your company's filings, and you can check his license yourself. Most formation websites are sales teams with no named professional behind them.",
  },
  {
    number: '2',
    title: 'We stay after formation.',
    description:
      'A foreign-owned single-member LLC must file Form 5472 with a pro forma Form 1120 every year, even with zero income. The penalty for missing it starts at $25,000. This filing is the core of our practice, not an add-on.',
  },
  {
    number: '3',
    title: 'Big Four standards, small-firm attention.',
    description:
      'Seven years at a Big Four firm means work that is documented, reviewed and done on time. A small practice means your questions go to the CPA, not a call centre.',
  },
  {
    number: '4',
    title: 'We understand your side.',
    description:
      'Yasir works between the U.S. and Pakistan. He knows the questions overseas founders actually have about banks, payment processors and getting paid.',
  },
  {
    number: '5',
    title: 'Honest advice before you pay.',
    description:
      'Not everyone needs a U.S. company, and not everyone needs an ITIN on day one. We tell you what you need now, what can wait, and what you can skip.',
  },
  {
    number: '6',
    title: 'One place for everything.',
    description:
      'Formation, EIN, yearly IRS filings and monthly bookkeeping are handled by the same team, so nothing falls between two providers.',
  },
];

export const WHO_THIS_IS_FOR = {
  heading: 'Who this is for',
  body: 'Amazon, Shopify and other online sellers; software developers, agencies and freelancers billing U.S. clients; SaaS founders; anyone abroad who needs a U.S. company to work with U.S. customers, platforms or payment processors; U.S. citizens and green card holders living abroad who need their U.S. tax returns filed; and small businesses that need their bookkeeping handled.',
};

export const ABOUT_CONTENT = {
  heading: 'About Yasir Riaz, CPA',
  paragraphs: [
    'Yasir Riaz is a Certified Public Accountant licensed in Texas (license no. 101630), which anyone can verify on the Texas State Board of Public Accountancy website. He runs Yasir Riaz CPA LLC, a U.S. tax and accounting practice serving clients remotely.',
    "He spent seven years in Houston at a Big Four firm, one of the world's four largest accounting firms, and left as a Manager. Before that he trained at another Big Four firm in Detroit in expatriate tax services, the area that deals with people and businesses crossing borders. He holds a degree in Accounting and Finance from the University of Michigan–Dearborn.",
    'Today his practice focuses on three things: U.S. tax returns for individuals, annual IRS compliance for foreign-owned U.S. LLCs (Form 5472 with the pro forma Form 1120), and bookkeeping in QuickBooks Online, where he is a Certified ProAdvisor. He also handles tax compliance for corporations and partnerships and advises their owners on structure and tax planning. He is registered with the IRS as a paid tax preparer.',
    'He is a U.S. citizen who divides his time between Dallas and Pakistan, so he understands both the U.S. rules and the practical problems of running a U.S. company from abroad: banks, payment processors, time zones and paperwork.',
  ],
  credentials: [
    {
      credential: 'CPA license',
      detail: 'Texas, no. 101630, publicly verifiable',
      verifyInstruction: 'Verify on the Texas State Board of Public Accountancy website',
      verifyUrl: 'https://www.tsbpa.texas.gov/',
    },
    {
      credential: 'Big Four experience',
      detail: 'Big Four firm, Houston, seven years, Manager',
    },
    {
      credential: 'Cross-border training',
      detail: 'Big Four firm, Detroit, expatriate tax services',
    },
    {
      credential: 'Education',
      detail: 'BBA, Accounting and Finance, University of Michigan–Dearborn',
    },
    {
      credential: 'Bookkeeping',
      detail: 'QuickBooks Online Certified ProAdvisor',
    },
    {
      credential: 'IRS',
      detail: 'Registered paid preparer (active PTIN)',
    },
    {
      credential: 'Languages',
      detail: 'English and Urdu',
    },
  ],
};
