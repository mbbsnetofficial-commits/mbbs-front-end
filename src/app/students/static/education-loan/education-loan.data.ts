export interface BankingPartner {
  id: string;
  name: string;
  shortName: string;
  category: 'psu' | 'private' | 'nbfc' | 'international';
  categoryLabel: string;
  logoText: string;
  badge?: string;
  maxAmount: string;
  interestRate: string;
  collateralReq: string;
  processingTime: string;
  tenure: string;
  features: string[];
  description: string;
}

export interface LoanComparisonItem {
  feature: string;
  mbbsNet: string;
  directBank: string;
  isHighlight?: boolean;
}

export interface LoanStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  timeline: string;
}

export interface LoanAdvisor {
  name: string;
  title: string;
  experience: string;
  avatar: string;
  languages: string;
  specialty: string;
  rating: string;
  reviewsCount: number;
  phone: string;
  whatsappMessage: string;
}

export interface StudentSuccessStory {
  id: string;
  studentName: string;
  program: string;
  university: string;
  country: string;
  flag: string;
  sanctionedAmount: string;
  lendingBank: string;
  quote: string;
  avatarText: string;
  rating: number;
  avatarBg: string;
}

export interface LoanFaq {
  question: string;
  answer: string;
  category: 'rates' | 'eligibility' | 'documents' | 'repayment';
}

export const BANKING_PARTNERS: BankingPartner[] = [
  {
    id: 'sbi',
    name: 'State Bank of India (SBI)',
    shortName: 'SBI',
    category: 'psu',
    categoryLabel: 'Public Sector (Govt Bank)',
    logoText: 'SBI',
    badge: 'Lowest Interest Rate',
    maxAmount: 'Up to ₹1.5 Crore',
    interestRate: 'From 8.85% p.a.',
    collateralReq: 'Tangible Collateral / Property',
    processingTime: '7 - 12 Working Days',
    tenure: 'Up to 15 Years',
    features: [
      'Lowest public sector interest rates in India',
      '0.50% special concession for female students',
      'Full 1-year moratorium after course completion',
      '100% tax exemption on interest under Section 80E',
      'Zero pre-payment penalties on early closure',
    ],
    description:
      'SBI Global Ed-Vantage provides subsidized, long-tenure overseas education financing with the lowest interest margins in India.',
  },
  {
    id: 'hdfc-credila',
    name: 'HDFC Credila Financial Services',
    shortName: 'HDFC Credila',
    category: 'nbfc',
    categoryLabel: 'Specialized Education NBFC',
    logoText: 'Credila',
    badge: 'Most Popular',
    maxAmount: 'Up to ₹1.5 Crore+',
    interestRate: 'From 9.50% p.a.',
    collateralReq: 'Collateral & Non-Collateral Options',
    processingTime: '3 - 5 Working Days',
    tenure: 'Up to 15 Years',
    features: [
      'No upper limit on loan amount for premier institutions',
      'Pre-visa sanction letter issued in under 48 hours',
      'Accepted across 1,000+ top global universities',
      'Covers 100% tuition, living expenses, and equipment',
      'Eligible for income tax deduction under Section 80E',
    ],
    description:
      'India’s first dedicated overseas education lender offering flexible collateral terms and rapid turnaround for visa approval.',
  },
  {
    id: 'bank-of-baroda',
    name: 'Bank of Baroda',
    shortName: 'Bank of Baroda',
    category: 'psu',
    categoryLabel: 'Public Sector (Govt Bank)',
    logoText: 'BOB',
    badge: 'Govt. Subsidized',
    maxAmount: 'Up to ₹1.5 Crore (Secured) / ₹40 Lakhs (Unsecured)',
    interestRate: 'From 9.15% p.a.',
    collateralReq: 'Flexible (Unsecured up to ₹40 Lakhs)',
    processingTime: '6 - 10 Working Days',
    tenure: 'Up to 15 Years',
    features: [
      'Baroda Scholar scheme for top-ranked global universities',
      'Unsecured non-collateral sanction up to ₹40 Lakhs',
      'Concessional interest rate for premier medical colleges',
      'Pre-admission sanction letters available',
      'Transparent govt banking norms with no hidden charges',
    ],
    description:
      'Trusted PSU institution offering attractive Baroda Scholar rates with both collateralized and uncollateralized options.',
  },
  {
    id: 'avanse',
    name: 'Avanse Financial Services',
    shortName: 'Avanse',
    category: 'nbfc',
    categoryLabel: 'Specialized Education NBFC',
    logoText: 'Avanse',
    badge: 'Fast Approval',
    maxAmount: 'Up to ₹75 Lakhs (Non-Collateral) / ₹1.5 Cr+ (Collateral)',
    interestRate: 'From 10.25% p.a.',
    collateralReq: 'Non-Collateral up to ₹75 Lakhs',
    processingTime: '3 - 4 Working Days',
    tenure: 'Up to 15 Years',
    features: [
      '100% cost of education covered with no margin money',
      'High non-collateral limits up to ₹75 Lakhs',
      'Living expenses, laptop, flights, and insurance funded',
      'Flexible repayment with simple interest during study',
      'Pre-visa disbursement to foreign university escrow',
    ],
    description:
      'Leading education-focused NBFC delivering end-to-end funding with generous unsecured limits and fast digital sanctions.',
  },
  {
    id: 'axis-bank',
    name: 'Axis Bank Education Loan',
    shortName: 'Axis Bank',
    category: 'private',
    categoryLabel: 'Private Sector Bank',
    logoText: 'Axis',
    badge: 'Quick Disbursement',
    maxAmount: 'Up to ₹75 Lakhs (Unsecured) / ₹1 Crore+ (Secured)',
    interestRate: 'From 10.50% p.a.',
    collateralReq: 'Non-collateral available for select lists',
    processingTime: '4 - 7 Working Days',
    tenure: 'Up to 15 Years',
    features: [
      'Prime institution list with unsecured loans up to ₹75 Lakhs',
      'Doorstep document collection and verification',
      'Multi-currency foreign exchange solutions integrated',
      'Comprehensive coverage of tuition and hostel fees',
      'Section 80E tax deduction certificate provided',
    ],
    description:
      'Premier private bank offering fast sanctions, high unsecured limits, and comprehensive multi-currency student forex.',
  },
  {
    id: 'icici-bank',
    name: 'ICICI Bank Education Loans',
    shortName: 'ICICI Bank',
    category: 'private',
    categoryLabel: 'Private Sector Bank',
    logoText: 'ICICI',
    badge: 'Instant Sanction',
    maxAmount: 'Up to ₹1 Crore+ (Secured) / ₹50 Lakhs (Unsecured)',
    interestRate: 'From 9.85% p.a.',
    collateralReq: 'Zero collateral for select institutions',
    processingTime: '3 - 5 Working Days',
    tenure: 'Up to 12 Years',
    features: [
      'Instant digital provisional sanction for visa filings',
      'Preferential foreign exchange rates and student forex card',
      'Covers living costs, exam fees, and travel expenses',
      'No collateral needed for top-tier international universities',
      'End-to-end digital tracking via mobile banking',
    ],
    description:
      'Seamless digital application process with prompt pre-visa sanction letters and competitive interest brackets.',
  },
  {
    id: 'auxilo',
    name: 'Auxilo Finserve',
    shortName: 'Auxilo',
    category: 'nbfc',
    categoryLabel: 'Specialized Education NBFC',
    logoText: 'Auxilo',
    badge: '100% Financing',
    maxAmount: 'Up to 100% Total Cost (No Upper Cap)',
    interestRate: 'From 10.50% p.a.',
    collateralReq: 'Collateral & Non-Collateral Tailored',
    processingTime: '3 - 5 Working Days',
    tenure: 'Up to 12 Years',
    features: [
      '100% cost of study financing including all living costs',
      'Customized solutions for medical, clinical, and PG programs',
      'Pre-admission loan sanctions before university confirmation',
      'Doorstep executive assistance throughout the application',
      'Multiple co-borrower options accepted',
    ],
    description:
      'Custom-tailored student loans built for high-demand professional healthcare and master’s programs worldwide.',
  },
  {
    id: 'idfc-first',
    name: 'IDFC FIRST Bank',
    shortName: 'IDFC FIRST',
    category: 'private',
    categoryLabel: 'Private Sector Bank',
    logoText: 'IDFC',
    badge: '100% Digital',
    maxAmount: 'Up to ₹75 Lakhs (Unsecured)',
    interestRate: 'From 10.25% p.a.',
    collateralReq: 'Zero Collateral Required',
    processingTime: '3 - 4 Working Days',
    tenure: 'Up to 10 Years',
    features: [
      'Zero physical paperwork with 100% digital journey',
      'High unsecured limit up to ₹75 Lakhs with no property',
      'No prepayment charges after initial lock-in',
      'Transparent interest calculation and flexible EMI dates',
      'Pre-visa sanction letters delivered digitally',
    ],
    description:
      'Modern digital private banking experience with zero collateral demands for accredited study destinations.',
  },
  {
    id: 'incred',
    name: 'InCred Financial Services',
    shortName: 'InCred',
    category: 'nbfc',
    categoryLabel: 'Education NBFC',
    logoText: 'InCred',
    badge: 'Flexible Terms',
    maxAmount: 'Up to ₹80 Lakhs (Non-Collateral)',
    interestRate: 'From 10.75% p.a.',
    collateralReq: 'Zero Collateral for Prime Universities',
    processingTime: '3 - 5 Working Days',
    tenure: 'Up to 12 Years',
    features: [
      'Flexible evaluation based on student potential and academics',
      'Non-collateral loans up to ₹80 Lakhs',
      'Wider co-applicant acceptance (parents, siblings, relatives)',
      'Pre-visa loan sanction confirmation for embassy interviews',
      'Direct disbursement to university international accounts',
    ],
    description:
      'Agile NBFC providing accessible non-collateral funding with flexible co-applicant acceptance criteria.',
  },
  {
    id: 'prodigy',
    name: 'Prodigy Finance',
    shortName: 'Prodigy',
    category: 'international',
    categoryLabel: 'International Borderless Lender',
    logoText: 'Prodigy',
    badge: 'No Co-signer Needed',
    maxAmount: 'Up to 100% Cost of Attendance ($USD / €EUR / £GBP)',
    interestRate: 'Competitive Global Floating APR',
    collateralReq: 'Zero Collateral, Zero Indian Co-signer',
    processingTime: '5 - 8 Working Days',
    tenure: 'Up to 20 Years',
    features: [
      'No collateral, no property mortgage, no Indian co-signer',
      'Loan assessed entirely on your future earning capability',
      'Direct remittance in USD, EUR, or GBP to university',
      'Long repayment tenure up to 20 years for low monthly EMIs',
      'Repay after you graduate and start your global career',
    ],
    description:
      'International fintech funding global medical and postgrad students without requiring parental property or co-signers.',
  },
  {
    id: 'mpower',
    name: 'MPOWER Financing',
    shortName: 'MPOWER',
    category: 'international',
    categoryLabel: 'International Borderless Lender',
    logoText: 'MPOWER',
    badge: 'Fixed Rate USD',
    maxAmount: 'Up to $100,000 USD (Approx. ₹84 Lakhs)',
    interestRate: 'Fixed International APR',
    collateralReq: 'Zero Collateral, Zero Co-signer',
    processingTime: '4 - 7 Working Days',
    tenure: 'Up to 10 Years',
    features: [
      'No Indian co-signer or collateral required',
      'Fixed interest rates so your payment never increases',
      'Official visa support letter issued for embassy filings',
      'Builds US credit history from your very first payment',
      'Direct tuition payout to partner universities in US & Canada',
    ],
    description:
      'Fixed-rate US Dollar education loans enabling students to study abroad entirely independent of parental collateral.',
  },
  {
    id: 'tata-capital',
    name: 'Tata Capital Financial Services',
    shortName: 'Tata Capital',
    category: 'nbfc',
    categoryLabel: 'Education NBFC',
    logoText: 'Tata',
    badge: 'Trusted Heritage',
    maxAmount: 'Up to ₹75 Lakhs (Unsecured) / ₹1.5 Cr (Secured)',
    interestRate: 'From 10.50% p.a.',
    collateralReq: 'Flexible Collateral & Non-Collateral',
    processingTime: '4 - 6 Working Days',
    tenure: 'Up to 12 Years',
    features: [
      'Backed by the trusted Tata heritage of integrity',
      'Transparent documentation and fee structure',
      'Doorstep guidance by dedicated relationship managers',
      'Pre-visa sanction with quick turnaround',
      'Flexible moratorium options during academic years',
    ],
    description:
      'Reliable institutional education finance with customer-centric terms, doorstep support, and fair interest margins.',
  },
];

export const LOAN_COMPARISON_ITEMS: LoanComparisonItem[] = [
  {
    feature: 'Service & Advisory Fee',
    mbbsNet: '100% FREE (Zero service charges or processing fees)',
    directBank: 'Third-party brokers charge ₹10,000 - ₹30,000 upfront',
    isHighlight: true,
  },
  {
    feature: 'Bank Options Compared',
    mbbsNet: '14+ Public, Private, NBFC & Global Lenders compared simultaneously',
    directBank: 'You must apply to 1 bank at a time with separate branch visits',
    isHighlight: true,
  },
  {
    feature: 'Average Sanction Time',
    mbbsNet: '3 to 7 Working Days (Fast-tracked priority channel)',
    directBank: '3 to 6 Weeks with frequent delays and paperwork rejections',
    isHighlight: true,
  },
  {
    feature: 'Non-Collateral Unsecured Loans',
    mbbsNet: 'Up to ₹75 Lakhs - ₹80 Lakhs without property mortgage',
    directBank: 'Rigid property collateral demanded for amounts over ₹7.5 Lakhs',
  },
  {
    feature: 'Application Journey',
    mbbsNet: '100% Paperless & Doorstep Document Pickup assistance',
    directBank: 'Multiple in-person branch visits, physical submissions & legal vetting',
  },
  {
    feature: 'Pre-Visa Loan Sanction',
    mbbsNet: 'Guaranteed pre-visa sanction letters accepted by embassies',
    directBank: 'Often demands visa approval before sanctioning loan funds',
  },
  {
    feature: 'Expenses Covered',
    mbbsNet: '100% Tuition + Living Expenses + Flights + Laptop + Health Insurance',
    directBank: 'Often restricts disbursement to university tuition fees only',
  },
  {
    feature: 'Tax Benefits & Advisory',
    mbbsNet: 'Complete guidance on Section 80E unlimited interest deduction',
    directBank: 'No dedicated advisory on tax rebates or optimal repayment structure',
  },
  {
    feature: 'Dedicated Loan Specialist',
    mbbsNet: 'Personal dedicated loan manager assigned via WhatsApp & Call',
    directBank: 'Unassigned call center queue with long wait times',
    isHighlight: true,
  },
];

export const LOAN_PROCESS_STEPS: LoanStep[] = [
  {
    stepNumber: '01',
    title: 'Profile Assessment & Lender Matching',
    subtitle: '10-minute digital evaluation',
    description:
      'Submit your academic profile, university admission letter, and co-applicant details. Our loan specialist analyzes your profile and matches you with top 3 lenders offering the lowest interest rates.',
    icon: 'user-check',
    timeline: 'Day 1',
  },
  {
    stepNumber: '02',
    title: 'Document Collection & Digital Verification',
    subtitle: 'Zero branch visits needed',
    description:
      'Upload your academic transcripts, KYC, ITR, and financial proofs digitally. We arrange free doorstep pickup for physical verification and perform instant pre-checks to prevent bank rejections.',
    icon: 'file-text',
    timeline: 'Day 2 - 3',
  },
  {
    stepNumber: '03',
    title: 'Fast-Track Sanction Letter',
    subtitle: 'Official embassy-approved letter',
    description:
      'Our priority desk expedites bank credit committee approval to secure your official Pre-Visa Loan Sanction letter within 3 to 7 working days, fulfilling strict visa financial proof criteria.',
    icon: 'award',
    timeline: 'Day 4 - 6',
  },
  {
    stepNumber: '04',
    title: 'Disbursement & University Remittance',
    subtitle: 'Direct international wire transfer',
    description:
      'Upon visa approval, the loan funds are disbursed directly to your overseas university in their local currency (EUR/USD/GBP) at best institutional forex rates, with living funds credited to your student account.',
    icon: 'send',
    timeline: 'Day 7 & Pre-Travel',
  },
];

export const LOAN_ADVISORS: LoanAdvisor[] = [
  {
    name: 'Ajay Suresh',
    title: 'Chief Financial & Admissions Strategist',
    experience: '8+ Years Exp',
    avatar: '/images/counselors/advisor-ajay-ai.jpg',
    languages: 'English, Tamil, Hindi',
    specialty: 'PSU Govt Loans & Large Sanctions',
    rating: '4.98',
    reviewsCount: 342,
    phone: '+917810028959',
    whatsappMessage: 'Hi Ajay, I need expert guidance for my overseas education loan.',
  },
  {
    name: 'Sanjay M',
    title: 'Senior Education Loan Specialist',
    experience: '7+ Years Exp',
    avatar: '/images/counselors/advisor-sanjay-ai.jpg',
    languages: 'English, Tamil, Malayalam',
    specialty: 'Non-Collateral & Fast Visa Sanctions',
    rating: '4.95',
    reviewsCount: 289,
    phone: '+917810028959',
    whatsappMessage: 'Hi Sanjay, I want to check my eligibility for a non-collateral loan.',
  },
  {
    name: 'Dr. Swethaa',
    title: 'Medical Education Financial Advisor',
    experience: '6+ Years Exp',
    avatar: '/images/counselors/advisor-swethaa-ai.jpg',
    languages: 'English, Tamil, Telugu',
    specialty: 'MBBS Overseas Loans & Section 80E',
    rating: '4.97',
    reviewsCount: 318,
    phone: '+917810028959',
    whatsappMessage: 'Hi Dr. Swethaa, I need advice on MBBS education loans and living expenses.',
  },
];

export const STUDENT_SUCCESS_STORIES: StudentSuccessStory[] = [
  {
    id: 'mathews-jomy',
    studentName: 'Mathews Jomy',
    program: 'MSc in Project Management',
    university: 'ESLSCA Business School',
    country: 'France',
    flag: '🇫🇷',
    sanctionedAmount: '₹32,50,000',
    lendingBank: 'Avanse Financial Services',
    quote:
      'Getting a non-collateral loan seemed impossible with traditional banks. The MBBS.net loan team matched me with Avanse and got my pre-visa sanction in 4 days without any hassle. Zero service fee charged!',
    avatarText: 'MJ',
    avatarBg: '#092B2A',
    rating: 5,
  },
  {
    id: 'chandraleka-s',
    studentName: 'Chandraleka Viswanaath',
    program: 'MEngSc in Chemical Engineering',
    university: 'University College Dublin (UCD)',
    country: 'Ireland',
    flag: '🇮🇪',
    sanctionedAmount: '₹42,00,000',
    lendingBank: 'HDFC Credila',
    quote:
      'The advisors at MBBS.net handled my entire paperwork, comparison, and bank liaison. Credila sanctioned the complete tuition plus living expenses. Truly transparent and deeply professional guidance.',
    avatarText: 'CV',
    avatarBg: '#006a44',
    rating: 5,
  },
  {
    id: 'abhishek-pawar',
    studentName: 'Abhishek Pawar',
    program: 'MBBS Medical Studies',
    university: 'Charles University, First Faculty',
    country: 'Czech Republic',
    flag: '🇨🇿',
    sanctionedAmount: '₹58,00,000',
    lendingBank: 'State Bank of India (SBI)',
    quote:
      'SBI Baroda Scholar and Ed-Vantage schemes offer the lowest interest rate. MBBS.net fast-tracked my SBI medical education loan in just 9 days with full living expense disbursement!',
    avatarText: 'AP',
    avatarBg: '#1e3a8a',
    rating: 5,
  },
  {
    id: 'kevin-jones',
    studentName: 'Kevin Jones',
    program: 'MBBS Overseas Medicine',
    university: 'St. George’s University School of Medicine',
    country: 'Caribbean',
    flag: '🏝️',
    sanctionedAmount: '₹75,00,000',
    lendingBank: 'ICICI Bank',
    quote:
      'Medical programs in the Caribbean have specific semester billing schedules. ICICI Bank structured my disbursements seamlessly with MBBS.net overseeing every milestone.',
    avatarText: 'KJ',
    avatarBg: '#065f46',
    rating: 5,
  },
  {
    id: 'kusuma-kotteti',
    studentName: 'Kusuma Kotteti',
    program: 'MSc Software Engineering',
    university: 'ESIGELEC',
    country: 'France',
    flag: '🇫🇷',
    sanctionedAmount: '₹28,00,000',
    lendingBank: 'Bank of Baroda',
    quote:
      'The loan comparison tool showed me that Bank of Baroda had an unbeatable rate for female students. My advisor walked me through every step until visa approval!',
    avatarText: 'KK',
    avatarBg: '#831843',
    rating: 5,
  },
  {
    id: 'monica-mani',
    studentName: 'Monica Mani Subramanian',
    program: 'MSc in Business Analytics',
    university: 'Dublin Business School',
    country: 'Ireland',
    flag: '🇮🇪',
    sanctionedAmount: '₹36,00,000',
    lendingBank: 'IDFC FIRST Bank',
    quote:
      'Completely paperless process! IDFC First approved my non-collateral loan digitally in 3 days. MBBS.net made my overseas study journey smooth and stress-free.',
    avatarText: 'MM',
    avatarBg: '#134e4a',
    rating: 5,
  },
];

export const EDUCATION_LOAN_FAQS: LoanFaq[] = [
  {
    category: 'rates',
    question: 'What interest rates are applicable for educational loans?',
    answer:
      'Overseas education loan interest rates typically range from 8.85% to 12.50% per annum depending on whether you choose a Public Sector Bank (PSU), Private Bank, or specialized NBFC. Public sector banks like SBI and Bank of Baroda offer the lowest rates (starting at 8.85% - 9.15% with a 0.50% concession for girl students), while private lenders and NBFCs (such as HDFC Credila, Avanse, and Axis Bank) start around 9.50% - 10.50% with faster turnaround and higher non-collateral thresholds.',
  },
  {
    category: 'eligibility',
    question: 'Can I get an education loan without collateral or property mortgage?',
    answer:
      'Yes, absolutely! Through our partner NBFCs and private banks (including Avanse, HDFC Credila, Axis Bank, and IDFC First), students can secure non-collateral (unsecured) education loans up to ₹75 Lakhs - ₹80 Lakhs. Additionally, international lenders like Prodigy Finance and MPOWER Financing provide up to 100% cost of attendance in USD/EUR without any Indian collateral or co-signer. Eligibility depends on your academic record, chosen university ranking, course employability, and co-applicant income.',
  },
  {
    category: 'eligibility',
    question: 'How long does it take to get an educational loan approved?',
    answer:
      'Through MBBS.net’s direct partner channels, NBFCs and private banks can issue a provisional pre-visa sanction letter within 3 to 5 working days. Public sector banks (SBI, Bank of Baroda) generally take 7 to 10 working days. If you have an urgent visa interview deadline, our expedited desk ensures priority processing.',
  },
  {
    category: 'eligibility',
    question: 'What are the basic eligibility criteria for an overseas education loan?',
    answer:
      'To be eligible, the student must be an Indian citizen with a confirmed admission or conditional offer letter from a recognized overseas university or medical college. You also need an eligible co-applicant (parent, sibling, spouse, or legal guardian) who has a steady source of income (salaried or self-employed) and a healthy CIBIL score (typically 685+). For international non-cosigner loans, eligibility is based on your university and future earning potential.',
  },
  {
    category: 'documents',
    question: 'What documents are required to apply for an educational loan?',
    answer:
      'Key documents include: (1) Student academic records (10th, 12th marksheets, Degree certificates), (2) Standardized test scores (NEET, IELTS, TOEFL, GRE if applicable), (3) University Admission / Offer letter with fee breakdown, (4) KYC documents for student and co-applicant (PAN card, Aadhaar card, Passport copy), (5) Co-applicant income proofs (Last 3 months salary slips, 2 years Form 16 / ITR, 6 months bank statements), and (6) Property documents only if applying for a secured collateral loan.',
  },
  {
    category: 'repayment',
    question: 'What expenses are covered under the educational loan?',
    answer:
      'Overseas education loans cover 100% of your academic and living expenses: university tuition fees, hostel and accommodation charges, travel/flight tickets, laptop and study equipment, books and library fees, student health insurance, and examination/lab expenses. Certain lenders also cover visa fees and pre-departure expenses.',
  },
  {
    category: 'repayment',
    question: 'What is a moratorium period and how does repayment work?',
    answer:
      'A moratorium period (repayment holiday) is the time during which you are not required to pay the full monthly EMI. It covers your entire course duration plus 6 months to 1 year after graduation (or 6 months after securing employment, whichever is earlier). During the moratorium, you may choose to pay simple interest, partial interest, or zero interest depending on the bank. Full EMI repayment starts only after the moratorium ends, with tenures stretching up to 15 years.',
  },
  {
    category: 'repayment',
    question: 'Can I get tax benefits on my education loan repayment under Section 80E?',
    answer:
      'Yes! Under Section 80E of the Indian Income Tax Act, the co-applicant or student can claim a 100% tax deduction on the entire interest paid towards the education loan. There is NO upper limit on the deduction amount, and the benefit can be claimed for up to 8 consecutive financial years starting from the year repayment begins. This significantly reduces the effective interest rate of your loan by 20% to 30% depending on your tax bracket.',
  },
];
