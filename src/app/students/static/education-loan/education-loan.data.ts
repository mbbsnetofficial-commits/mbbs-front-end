export interface GoStudyBankCard {
  id: string;
  name: string;
  shortName: string;
  question: string;
  benefits: string[];
  ctaText: string;
}

export interface GoStudyConsultant {
  name: string;
  image: string;
  p1: string;
  p2: string;
  tag1: string;
  tag2: string;
}

export interface GoStudyStory {
  id: string;
  name: string;
  academics: string;
  quote: string;
  image: string;
}

export interface GoStudyFaq {
  question: string;
  answer: string;
}

export const GOSTUDY_BANK_CARDS: GoStudyBankCard[] = [
  {
    id: 'avanse_card',
    name: 'Avanse',
    shortName: 'Avanse',
    question: 'Benefits of choosing Avanse Education Loan through MBBS.net?',
    benefits: [
      'Complete loan processing in 4 to 10 working days',
      'Get Pre Approved loan approval up to ₹60 lakhs within 5 days',
      'Access funds with no collateral required',
      'Partial Simple Interest Rs. 2,000 to Rs. 5,000/month',
      'Loans are available even with CIBIL deviations',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'hdfc_card',
    name: 'Credila',
    shortName: 'Credila',
    question: 'Benefits of choosing Credila through MBBS.net?',
    benefits: [
      'Partial Simple Interest of Rs. 5,000 per month',
      'Collateral-Free Loan Up to Upto 60 Lakhs',
      'Loans are disbursed within 4 to 10 working days',
      'Eligible for tax claims under the Income Tax Act',
      'Secure loans even before admission',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'axis_card',
    name: 'Axis Bank',
    shortName: 'Axis',
    question: 'Benefits of choosing Axis education loan through MBBS.net?',
    benefits: [
      'Repayment options: moratorium for the course plus 1 year',
      'Secure up to ₹75 lakhs without any collaterals',
      'Interest rates begin at 9.99%, with competitive fees offered',
      'Loans are processed within 15 days',
      'Eligible for tax benefits under the Income Tax Act',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'bob_card',
    name: 'Bank of Baroda',
    shortName: 'Bank of Baroda',
    question: 'Benefits of choosing Bank of Baroda through MBBS.net?',
    benefits: [
      'Repayment period ranges from 10 to 15 years',
      'Offers up to ₹1.5 crore with collateral for students',
      'Interest rates start from BRLLR + 1.75%',
      'No processing fees for loans up to ₹7.50 lakhs',
      'Loans are processed and disbursed within 15 working days',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'icici_card',
    name: 'ICICI',
    shortName: 'ICICI',
    question: 'Benefits of choosing ICICI Education Loan through MBBS.net?',
    benefits: [
      'Repayment tenure ranges from 10 to 14 years',
      'Up to ₹3 crore without collateral for students',
      'No margin requirement for loans to students',
      'Easy and hassle-free digital process, with no branch visits required',
      'Tailored educational loan products',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'auxilo_card',
    name: 'Auxilo',
    shortName: 'Auxilo',
    question: 'Benefits of choosing Auxilo through MBBS.net?',
    benefits: [
      'Various repayment options to fit your financial situation',
      'Up to 100% financing available without collateral',
      'Benefit from competitive interest rates starting at 11.5%',
      'Fast loan processing and disbursal to ensure timely access',
      'Provides additional perks such as pre-visa disbursement',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'idfc_card',
    name: 'IDFC First',
    shortName: 'IDFC',
    question: 'Benefits of choosing IDFC Education Loan through MBBS.net?',
    benefits: [
      'Repayment tenure ranges from 10 to 14 years',
      'Up to 75 lakhs without collateral for category-based institutions',
      'Offers up to 100% of the Education Cost with collateral',
      'Easy and hassle-free digital process, with no branch visits required',
      'Provides education loans across most parts of India',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'incred_card',
    name: 'INCRED',
    shortName: 'INCRED',
    question: 'Benefits of choosing INCRED Education Loan through MBBS.net?',
    benefits: [
      'No Upper-Limit in the Loan Amount',
      'Best Interest Rates in the Market',
      'Minimal documentation for Collateral Loans',
      'Loan Processing on Priority basis',
      'Customized Loan Packages and Services',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'mpower_card',
    name: 'MPower',
    shortName: 'MPower',
    question: 'Benefits of choosing MPower Education Loan through MBBS.net?',
    benefits: [
      'Low interest-rate Loans with High Limit',
      '6-month post graduation grace period',
      'Completely Online and Hassle-free Process',
      'All your expenses covered under one roof',
      'No CIBIL Score criteria',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'prodigy_card',
    name: 'Prodigy',
    shortName: 'Prodigy',
    question: 'Benefits of choosing Prodigy Education Loan through MBBS.net?',
    benefits: [
      'Cheapest Interest Rate',
      'No Penalty for Early Payment',
      'Covers Entire Study Expenses',
      'No Marginal Cost',
      'Acceptance Document not needed for Collateral free Loans',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'sbi_card',
    name: 'SBI',
    shortName: 'SBI',
    question: 'Benefits of choosing SBI Education Loan through MBBS.net?',
    benefits: [
      'Repayment period ranges from 10 to 15 years',
      'Offers up to ₹1.5 crore with collateral for students',
      'Loans are disbursed within 30 working days',
      'SBI offers pre-admission sanction letters based on the student’s profile',
      'Loan sanction before i20/CAS/Visa',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'tata_card',
    name: 'Tata Capital',
    shortName: 'Tata Capital',
    question: 'Benefits of choosing Tata Capital Through MBBS.net?',
    benefits: [
      'Cover the rising costs of quality education',
      'Flexible, customized financing options are available',
      'Access specialized overseas study loan schemes',
      'Enjoy tax benefits on interest payments',
      'Benefit from Post-Study Moratorium Period',
    ],
    ctaText: 'Talk to an our expert',
  },
  {
    id: 'yes_card',
    name: 'Yes Bank',
    shortName: 'Yes Bank',
    question: 'Benefits of choosing Yes Bank through MBBS.net?',
    benefits: [
      'No Collateral Required for Loan Approval',
      'Flexible Repayment Options',
      '1-Minute In-Principle Loan Approval',
      'Quick Loan Disbursal for Immediate Needs',
      'Competitive interest rates',
    ],
    ctaText: 'Talk to an our expert',
  },
];

export const GOSTUDY_CONSULTANTS: GoStudyConsultant[] = [
  {
    name: 'Ajith',
    image: '/assets/education-loan/consultants/ajith.png',
    p1: 'With 7 years of innovative expertise, Ajith is a trusted educational loan specialist offering expert financial support.',
    p2: 'His commitment to finding the best financial solutions makes him an invaluable resource.',
    tag1: 'Loan Specialist',
    tag2: 'Strategist',
  },
  {
    name: 'Bharath',
    image: '/assets/education-loan/consultants/bharath.png',
    p1: 'With 4 years of experience, Bharath specialises in securing essential approvals for educational loans.',
    p2: 'He provides tailored guidance to align your profile with your financial needs.',
    tag1: 'Approval Expert',
    tag2: 'Focused',
  },
  {
    name: 'Kamalanathan M',
    image: '/assets/education-loan/consultants/kamal.png',
    p1: 'With over 20 years of experience, Kamalanathan expertly guides students through securing educational loans.',
    p2: 'His unwavering dedication ensures top-notch support throughout the entire process.',
    tag1: 'Industry Pro',
    tag2: 'Experienced',
  },
  {
    name: 'Karthik SP',
    image: '/assets/education-loan/consultants/karthick.png',
    p1: 'With four years of student-focused experience, Karthick efficiently addresses and resolves educational loan queries.',
    p2: 'His expertise ensures you receive tailored solutions for securing your financial aid.',
    tag1: 'Loan guide',
    tag2: 'Problem Solver',
  },
  {
    name: 'Naveen Santhosh',
    image: '/assets/education-loan/consultants/santhosh.png',
    p1: 'With years of expertise in managing student loans, Naveen provides exceptional support with confidence and positivity.',
    p2: 'His remarkable assurance helps students navigate the loan process smoothly and successfully.',
    tag1: 'Expert handling',
    tag2: 'Reliable',
  },
];

export const GOSTUDY_STORIES: GoStudyStory[] = [
  {
    id: 'student_1',
    name: 'Mathews Jomy',
    academics: 'MSc in PM - ESLSCA Business School',
    quote:
      "I had an exceptional experience with MBBS.net, which played a pivotal role in helping me achieve my dream of pursuing a master's degree in Paris, France. The process was smooth and well-organized, thanks to their expert guidance at every step. A special mention goes to Riya, whose unwavering support and personalized assistance made the entire journey stress-free. She was always available to answer my questions, help with the paperwork, and offer invaluable advice. Thanks to Riya and the dedicated team at MBBS.net, I am now studying in one of the most beautiful cities in the world.",
    image: '/assets/education-loan/mathews-jomy.jpg',
  },
  {
    id: 'student_2',
    name: 'Chandraleka Viswanaath Santhamani',
    academics: 'MEngSc in Chemical Engineering - UCD',
    quote:
      "I want to express my heartfelt thanks to my counselor, Thiru, for his outstanding support throughout my application process. His guidance and expertise played a crucial role in helping me secure an offer from University College Dublin (UCD) in Ireland. I am also thrilled to share that I received a €10,000 scholarship, which would not have been possible without Thiru's diligent efforts. A special thanks to Nagendran, who assisted me with the visa process. His thorough knowledge and prompt help ensured that I received my visa approval smoothly and without any hassle. I am incredibly grateful to both Thiru and Nagendran for their invaluable assistance.",
    image: '/assets/education-loan/chandraleka-viswanaath-santhamani.jpg',
  },
  {
    id: 'student_3',
    name: 'Abhishek Pawar',
    academics: 'MSc Data Analytics - National College of Ireland',
    quote:
      'I had an outstanding experience with MBBS.net and Mateen. They took care of everything, from preparing for English proficiency exams to selecting courses and finding excellent accommodation. As a working professional, I was struggling to find time for the visa and admission process, but MBBS.net and Mateen handled everything with expertise, making the entire process incredibly smooth for me. Mateen supported me at every stage of this journey. I truly believe they are the best in the market, and I would give them a 10 out of 10 for their service and support.',
    image: '/assets/education-loan/abhishek-pawar.jpg',
  },
  {
    id: 'student_4',
    name: 'Anand Mathew',
    academics: 'MSc in International Management - UOG',
    quote:
      'I recently applied for an overseas student visa through MBBS.net, and I must say the entire process was exceptionally smooth. I want to extend my heartfelt thanks to Riya from the Chennai branch, who handled my visa application with utmost professionalism. Riya provided a clear picture of the entire process and guided me every step of the way. Her expertise and assistance were invaluable, and I am incredibly grateful for her support. I also want to thank Vineetha for her help. Riya truly stands out as an excellent counselor, and I’m thankful for her guidance throughout this journey.',
    image: '/assets/education-loan/anand-mathew.jpg',
  },
  {
    id: 'student_5',
    name: 'Kevin Jones',
    academics: 'MSc in Project Management - ESLSCA Business School',
    quote:
      'I want to express my heartfelt gratitude to Riya ma’am and the entire team at MBBS.net for their exceptional assistance in securing my visa for Masters in Project Management in France. Riya’s dedication, attention to detail, and prompt communication made the entire process seamless and stress-free. Her professionalism and willingness to go the extra mile were truly commendable, and I could not have done it without her support. I highly recommend MBBS.net to anyone in need of visa assistance or study abroad loan services.',
    image: '/assets/education-loan/kevin_jones.jpg',
  },
  {
    id: 'student_6',
    name: 'Kusuma Kotteti',
    academics: 'MSc Software Engineering - ESIGELEC',
    quote:
      'I had the best experience with RIYA and Sundhari for my application process through this consultancy, and I must say their guidance was invaluable. Both are incredibly knowledgeable and provided exceptional support every step of the way. Riya handled my visa process seamlessly, ensuring a smooth and successful application. Thanks to their expertise and dedication, I am now on my way to pursuing my master’s in France. I highly recommend this consultancy and the entire team for their outstanding service!',
    image: '/assets/education-loan/kusuma-kotteti.jpg',
  },
  {
    id: 'student_7',
    name: 'Monica Mani Subramanian',
    academics: 'MSc in Business Analytics - DBS',
    quote:
      'Ramya is my consultant in MBBS.net. She is a super helper! I am happy to say that I got the best consultant. She made everything so easy for me. From day one she has been giving excellent guidance for applying to the college, loan process and other essential documents. She always came up with the best solutions when I was stuck on any kind of issue. Whenever I had questions, she was always there to help, no matter what time it was. She is one of the main reasons that I am here today because of her kindness and support.',
    image: '/assets/education-loan/monica-mani-subramanian.jpg',
  },
  {
    id: 'student_8',
    name: 'Siddharth Ratheesh',
    academics: 'MSc in Computer Science - EPITA',
    quote:
      'I had an outstanding experience with MBBS.net while planning my master’s in Ireland. Sundari was incredibly efficient, quickly providing me with a tailored list of courses and guiding me seamlessly through the application process. After receiving an offer, Mr. Vigneshwar N expertly handled the visa process, offering clear guidance on documentation and cover letters. Their prompt responses and attention to detail made the entire journey smooth and stress-free. I’m deeply grateful for their support.',
    image: '/assets/education-loan/siddharth-ratheesh.jpg',
  },
  {
    id: 'student_9',
    name: 'Niveditha Vudhayagiri',
    academics: 'MSc in Financial Data Science - UCD',
    quote:
      'It was very helpful from consulting about courses in France up until obtaining the visa. Highly recommend MBBS.net to all who are aspiring for abroad studies. Especially my consultant Riya who has been with me in every step of the process. Her expertise in overseas education loans made our application journey effortless and quick.',
    image: '/assets/education-loan/niveditha-vudhayagiri.jpg',
  },
];

export const GOSTUDY_FAQS: GoStudyFaq[] = [
  {
    question: 'What interest rates are applicable for educational loans?',
    answer:
      'Interest rates vary depending on the lender, loan type, and financial profile. We will help you understand the rates available and find the most favourable terms.',
  },
  {
    question: 'How long does it take to get an educational loan approved?',
    answer:
      'The approval time varies based on the lender and the completeness of your application. Typically, it takes a few weeks. We will keep you informed throughout the process to ensure timely approval.',
  },
  {
    question: 'What are the eligibility criteria for an educational loan?',
    answer:
      'Eligibility typically depends on factors such as the course of study, the chosen institution, academic record, and financial need. Specific criteria may vary, so we’ll help you out with it.',
  },
  {
    question: 'What documents are required to apply for an educational loan?',
    answer:
      'Commonly required documents include proof of admission, academic records, identification proof, income statements, and details of the co-signer. We will provide a detailed checklist.',
  },
  {
    question: 'What is the loan repayment process and tenure?',
    answer:
      'Loan repayment terms vary depending on the lender and loan type. Typically, repayments start after a grace period following course completion.',
  },
];

export const MEDIA_LOGOS = [
  { name: 'Times Now', src: '/assets/education-loan/media/times-now-black.png' },
  { name: 'CNBC', src: '/assets/education-loan/media/cnbc-black.png' },
  { name: 'Economic Times', src: '/assets/education-loan/media/economic-times-black.png' },
  { name: 'Outlook', src: '/assets/education-loan/media/outlook-black.png' },
  { name: 'Republic', src: '/assets/education-loan/media/republic-black.png' },
  { name: 'The Hindu', src: '/assets/education-loan/media/the-hindu-black.png' },
];

export const UNIVERSITY_LOGOS_ROW1 = [
  '3is.webp',
  'Aivancity.webp',
  'American-College-Dublin.webp',
  'Athlone-Institute-of-Technology.webp',
  'Atlantic-Technological-University.webp',
  'audencia.webp',
  'BHMS-Switzerland.webp',
];

export const UNIVERSITY_LOGOS_ROW2 = [
  'Brescia-University-College.webp',
  'Burgundy-School-of-Business.webp',
  'CCT-College-Dublin.webp',
  'CY-Tech.webp',
  'Coventry-University.webp',
  'DBS.webp',
  'DCU.webp',
];

export const UNIVERSITY_LOGOS_ROW3 = [
  'Dorset-College.webp',
  'Dundalk-Institute-of-Technology.webp',
  'EAE.webp',
  'EDC.webp',
  'EM-Normandie.webp',
  'epita.webp',
  'galway.webp',
];

export const UNIVERSITY_LOGOS_ROW4 = [
  'griffith.webp',
  'Heriot-Watt-University.webp',
  'Lancaster-University.webp',
  'limerick.webp',
  'maynooth.webp',
  'UCC.webp',
  'UCd.webp',
];
