export interface UkProgram {
  title: string;
  category: 'medicine' | 'bachelors' | 'masters' | 'mba' | 'phd';
  duration: string;
  intakes: string;
  feeGbp: string;
  feeInr: string;
  requirement: string;
  description: string;
  highlights: string[];
}

export interface UkUniversity {
  name: string;
  logo: string;
  city: string;
  worldRank: string;
  medicalRank: string;
  popularCourse: string;
  tuitionFeeRange: string;
  ucatNeet: string;
  ieltsScore: string;
}

export interface UkScholarship {
  name: string;
  type: string;
  amount: string;
  eligibility: string;
  deadline: string;
}

export interface UkLivingCostItem {
  category: string;
  londonGbp: string;
  outerLondonGbp: string;
  inrEstimate: string;
}

export interface UkConsultant {
  name: string;
  photo: string;
  title: string;
  experience: string;
  bio: string;
  tags: string[];
}

export interface UkFaqItem {
  question: string;
  answer: string;
  isOpen?: boolean;
}

export interface UkBranch {
  id: string;
  city: string;
  isHq?: boolean;
  address: string;
  phone: string;
  email: string;
  mapEmbedUrl: string;
}

export const UK_HIGHLIGHTS: string[] = [
  '50 of the top 100 global universities are located in the United Kingdom',
  'GMC (General Medical Council) recognized primary medical qualifications (MBBS / MBChB)',
  'Affordable higher education starting from £10,000–£14,000 per annum for medical sciences',
  'Study in the UK without IELTS with 70%+ in 12th Standard English at select top universities',
  'Generous merit scholarships and tuition waivers up to £4,000–£10,000 (100% for PhDs)',
  '2-Year Post-Study Work Visa (Graduate Route) with no employer sponsorship needed',
  'Direct clinical placement pathway into the NHS 2-Year Foundation Training Programme (FY1 & FY2)',
  'High average graduate starting salary (£35,000–£45,000+ for medical and clinical graduates)',
  'Part-time work permitted up to 20 hours/week during terms and 40 hours during holidays',
  'Direct progression to Permanent Residency (ILR) through the UK Skilled Worker Visa route',
];

export const UK_PROGRAMS: UkProgram[] = [
  {
    title: 'MBBS / MBChB Primary Medical Degree',
    category: 'medicine',
    duration: '5 Years',
    intakes: 'September',
    feeGbp: '£28,000 – £44,000 / year',
    feeInr: '₹29.5 L – ₹46.5 L / year',
    requirement: '12th PCB 85%+ | UCAT / BMAT | NEET Qualified',
    description: 'World-recognized primary medical qualification featuring integrated clinical attachments in major NHS Trust hospitals, patient-facing training from Year 1, and direct entry into the NHS Foundation Programme (FY1).',
    highlights: ['GMC & WHO recognized', 'Direct NHS Foundation Year 1 (FY1) eligibility', 'Hands-on clinical dissection & modern simulation labs', 'UKMLA / PLAB exam preparation integrated'],
  },
  {
    title: 'Graduate Entry Medicine (MBChB / MBBS)',
    category: 'medicine',
    duration: '4 Years (Accelerated)',
    intakes: 'September',
    feeGbp: '£32,000 – £48,000 / year',
    feeInr: '₹33.5 L – ₹50.5 L / year',
    requirement: "Bachelor's in Life Sciences (60%+) | UCAT / GAMSAT",
    description: 'Accelerated medical pathway designed for life-science, biomedical, and pharmacy graduates wanting to earn an accredited UK medical degree in 4 intensive years.',
    highlights: ['Save 1 full academic year', 'Intensive clinical curriculum', 'High NHS residency placement rate', 'Russell Group medical faculties'],
  },
  {
    title: 'BSc (Hons) Biomedical Sciences',
    category: 'bachelors',
    duration: '3 Years (or 4 Years with Placement)',
    intakes: 'September / January',
    feeGbp: '£14,500 – £22,000 / year',
    feeInr: '₹15.2 L – ₹23.1 L / year',
    requirement: '12th PCB 60%+ | IELTS 6.0 (or 70% in 12th English)',
    description: 'IBMS-accredited undergraduate program providing foundational expertise in cellular pathology, clinical immunology, molecular genetics, and human physiology with optional paid NHS pathology lab placements.',
    highlights: ['IBMS (Institute of Biomedical Science) accredited', 'Pathway to Graduate Entry Medicine', '1-year optional paid NHS clinical placement', 'High laboratory research exposure'],
  },
  {
    title: 'BSc (Hons) Medical & Clinical Sciences',
    category: 'bachelors',
    duration: '3 Years',
    intakes: 'September',
    feeGbp: '£15,000 – £23,500 / year',
    feeInr: '₹15.7 L – ₹24.6 L / year',
    requirement: '12th PCB 65%+ | IELTS 6.5 (Waivers available)',
    description: 'Rigorous pre-clinical curriculum bridging foundational medical biology, pharmacology, epidemiology, and diagnostic imaging for aspiring physicians and clinical scientists.',
    highlights: ['Direct clinical case studies', 'Preparation for UCAT & medical school interviews', 'State-of-the-art anatomy dissection suites', 'Transfer opportunities to clinical medicine'],
  },
  {
    title: 'MSc Clinical Research & Pharmacology',
    category: 'masters',
    duration: '1 Year Intensive',
    intakes: 'September / January',
    feeGbp: '£14,000 – £24,000 / total',
    feeInr: '₹14.7 L – ₹25.2 L / total',
    requirement: "Bachelor's in Science, Pharmacy, MBBS or BDS (55%+)",
    description: '1-year fast-track Master’s training students in clinical trial design, pharmacovigilance, regulatory affairs, and good clinical practice (GCP) with UK and global pharmaceutical giants.',
    highlights: ['Complete in just 12 months', 'No GRE required', 'High demand in AstraZeneca, GSK & NHS trials units', '2-Year Graduate Route PSW eligibility'],
  },
  {
    title: 'Master of Public Health (MPH)',
    category: 'masters',
    duration: '1 Year Intensive',
    intakes: 'September / January',
    feeGbp: '£14,500 – £25,500 / total',
    feeInr: '₹15.2 L – ₹26.8 L / total',
    requirement: "Bachelor's Degree in Health, Science, or Social Science (50%+)",
    description: 'Internationally respected curriculum focusing on global disease prevention, biostatistics, health economics, epidemiology, and health systems management for WHO, UNICEF, and government ministries.',
    highlights: ['No GMAT/GRE needed', 'Faculty involved in global pandemic response', 'Extensive WHO & UK Health Security Agency alumni network', 'High return on investment in 1 year'],
  },
  {
    title: 'MBA in Healthcare & Hospital Management',
    category: 'mba',
    duration: '1 Year',
    intakes: 'September / January',
    feeGbp: '£15,000 – £32,000 / total',
    feeInr: '₹15.7 L – ₹33.6 L / total',
    requirement: "Bachelor's degree | Work experience optional at many universities",
    description: 'Strategic management qualification blending healthcare economics, medical informatics, hospital operations, quality compliance, and healthcare leadership.',
    highlights: ['1-Year executive or fresh graduate formats', 'NHS trust management consulting projects', 'No GMAT required at numerous accredited business schools', 'High-paying administrative leadership roles'],
  },
  {
    title: 'PhD in Medical Sciences & Clinical Research',
    category: 'phd',
    duration: '3 to 4 Years',
    intakes: 'Rolling (Oct / Jan / April)',
    feeGbp: '£16,000 – £26,000 / year (Full Waivers Available)',
    feeInr: '₹16.8 L – ₹27.3 L / year',
    requirement: "Master's degree (60%+) & Research Proposal",
    description: 'Original doctoral research under globally renowned principal investigators across oncology, genomics, neurobiology, and regenerative medicine with fully funded scholarships and UKRI stipends.',
    highlights: ['100% Tuition fee waivers & living stipends available', 'Access to the UK Biobank and top research clusters', '3-Year Post-Study Work Permit for PhD holders', '98% post-doctorate global employability rate'],
  },
];

export const UK_UNIVERSITIES: UkUniversity[] = [
  {
    name: 'University of Oxford',
    logo: '/images/universities/partners/University-of-Oxford.png',
    city: 'Oxford, England',
    worldRank: '#3 (QS World 2026)',
    medicalRank: '#1 in UK for Medicine',
    popularCourse: 'Pre-clinical & Clinical Medicine (BM BCh)',
    tuitionFeeRange: '£38,000 – £48,000',
    ucatNeet: 'BMAT / UCAT + High Academic Merit',
    ieltsScore: 'IELTS 7.5 (7.0 each)',
  },
  {
    name: 'University of Cambridge',
    logo: '/images/universities/partners/University-of-Cambridge.png',
    city: 'Cambridge, England',
    worldRank: '#5 (QS World 2026)',
    medicalRank: '#2 in UK for Clinical Medicine',
    popularCourse: 'Medicine (MB, BChir) / Medical Sciences',
    tuitionFeeRange: '£40,000 – £52,000',
    ucatNeet: 'UCAT + Supervised Clinical Interviews',
    ieltsScore: 'IELTS 7.5 (7.0 each)',
  },
  {
    name: 'Brunel University London',
    logo: '/images/universities/partners/brunel-university-london.png',
    city: 'London, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS',
    tuitionFeeRange: '£49,395 / yr (Total: £246,975)',
    ucatNeet: 'No UCAT Required · Direct Entry | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 64, Toefl - 98 | Waiver: Y (CBSE, ICSE, Stateboard - 80%)',
  },
  {
    name: 'King’s College London',
    logo: '/images/universities/partners/kings-college-london.png',
    city: 'London, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS',
    tuitionFeeRange: '£60,200 / yr (Total: £301,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 38, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 69, Toefl - 100',
  },
  {
    name: 'Queen Mary University of London',
    logo: '/images/universities/partners/queen-mary-university-of-london.png',
    city: 'London, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS',
    tuitionFeeRange: '£38,000 – £48,000 / year',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 37, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 69, Toefl - 100 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 85%)',
  },
  {
    name: 'University College London',
    logo: '/images/universities/partners/university-college-london.svg',
    city: 'London, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS/BSc',
    tuitionFeeRange: '£68,760 / yr (Total: £343,800)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 37, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 80, Toefl - 109 | Waiver: Y (CBSE, ICSE - 80%)',
  },
  {
    name: 'University of Buckingham',
    logo: '/images/universities/partners/university-of-buckingham.png',
    city: 'Buckingham, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MB ChB Medicine',
    tuitionFeeRange: '£42,300 / yr (Total: £211,500)',
    ucatNeet: 'No UCAT Required · Direct Entry | 12th: A Level - ABB, IB - 34, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 64, Toefl - 98 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 85%)',
  },
  {
    name: 'University of Lancashire',
    logo: '/images/universities/partners/university-of-lancashire.svg',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MBBS in Medicne and Surgery',
    tuitionFeeRange: '£49,000 / yr (Total: £245,000)',
    ucatNeet: 'No UCAT Required · Direct Entry | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 102, DET - 130 | Waiver: Y (CBSE, ICSE -85%, Stateboard - 85%)',
  },
  {
    name: 'University of Edinburgh',
    logo: '/images/universities/partners/university-of-edinburgh.jpg',
    city: 'Edinburgh, Scotland',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MBChB Medicine',
    tuitionFeeRange: '£71,640 / yr (Total: £358,200)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 38, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 80, Toefl - 110 | Waiver: Y (CBSE, ICSE -85%, Stateboard - 85%)',
  },
  {
    name: 'University of Glasgow',
    logo: '/images/universities/partners/university-of-glasgow.png',
    city: 'Glasgow, Scotland',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBChB',
    tuitionFeeRange: '£62,730 / yr (Total: £313,650)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 38, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 80, Toefl - 109 | Waiver: Y (CBSE, ICSE - 80%)',
  },
  {
    name: 'University of Hertfordshire',
    logo: '/images/universities/partners/university-of-hertfordshire.png',
    city: 'Hatfield, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS',
    tuitionFeeRange: '£47,500 / yr (Total: £237,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 64, Toefl - 98 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 80%)',
  },
  {
    name: 'University of Leicester',
    logo: '/images/universities/partners/university-of-leicester.png',
    city: 'Leicester, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBChB',
    tuitionFeeRange: '£30,150 / yr (Total: £150,750)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - ABB, IB - 34, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 75, Toefl - 110,DET - 140 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 80%)',
  },
  {
    name: 'University of Manchester',
    logo: '/images/universities/partners/university-of-manchester.png',
    city: 'Manchester, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBChB',
    tuitionFeeRange: '£52,500 / yr (Total: £262,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 65, Toefl - 110 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 85%)',
  },
  {
    name: 'University of Sheffield',
    logo: '/images/universities/partners/university-of-sheffield.png',
    city: 'Sheffield, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBChB',
    tuitionFeeRange: '£47,575 / yr (Total: £237,875)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 72, Toefl - 103 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 85%)',
  },
  {
    name: 'University of East Anglia',
    logo: '/images/universities/partners/university-of-east-anglia.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MBChB Medicine',
    tuitionFeeRange: '£49,800 / yr (Total: £249,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 34, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 72, Toefl - 103 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 85%)',
  },
  {
    name: 'Queens University Belfast',
    logo: '/images/universities/partners/queens-university-belfast.png',
    city: 'Belfast, Northern Ireland',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MB in Medicine',
    tuitionFeeRange: '£39,990 / yr (Total: £199,950)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 34, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 64, Toefl - 95, DET - 110 | Waiver: Y (CBSE, ICSE - 75%, Stateboard - 80%)',
  },
  {
    name: 'University of Southampton',
    logo: '/images/universities/partners/university-of-southampton.png',
    city: 'Southampton, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine BM5 (BMBS)',
    tuitionFeeRange: '£53,300 / yr (Total: £266,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 64, Toefl - 95, DET - 110 | Waiver: Y (CBSE, ICSE - 75%, Stateboard - 80%)',
  },
  {
    name: 'University of Newcastle',
    logo: '/images/universities/partners/university-of-newcastle.png',
    city: 'Newcastle, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine and Surgery MB BS',
    tuitionFeeRange: '£48,600 / yr (Total: £243,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 81, Toefl - 110, DET - 145 | Waiver: Y (CBSE, ICSE - 75%)',
  },
  {
    name: 'Keele University',
    logo: '/images/universities/partners/Eu.webp',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBChB',
    tuitionFeeRange: '£38,000 – £48,000 / year',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 37, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 69, Toefl - 95 | Waiver: Y (CBSE, ICSE - 70%, Stateboard - 75%)',
  },
  {
    name: 'University of Nottingham',
    logo: '/images/universities/partners/university-of-nottingham.png',
    city: 'Nottingham, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'BMBS Hons in Medicine',
    tuitionFeeRange: '£48,900 / yr (Total: £244,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 34, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 79, Toefl - 110, DET - 145 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 85%)',
  },
  {
    name: 'City St George\'s University London',
    logo: '/images/universities/partners/city-st-georges-university-london.png',
    city: 'London, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS',
    tuitionFeeRange: '£47,380 / yr (Total: £236,900)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 69, Toefl - 100 | Waiver: Y (CBSE, ICSE - 75%, Stateboard - 75%)',
  },
  {
    name: 'University of Birmingham',
    logo: '/images/universities/partners/university-of-birmingham.png',
    city: 'Birmingham, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine and Surgery MBChB',
    tuitionFeeRange: '£45,828 / yr (Total: £229,140)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 67, Toefl - 95 | Waiver: Y (CBSE, ICSE -80%, Stateboard - 85%)',
  },
  {
    name: 'University of Aberdeen',
    logo: '/images/universities/partners/university-of-aberdeen.png',
    city: 'Aberdeen, Scotland',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine (MBChB)',
    tuitionFeeRange: '£50,100 / yr (Total: £250,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 67, Toefl - 95',
  },
  {
    name: 'University of Exeter',
    logo: '/images/universities/partners/university-of-exeter.png',
    city: 'Exeter, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'BMBS Hons in Medicine',
    tuitionFeeRange: '£49,300 / yr (Total: £246,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 38, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 75, Toefl - 110, DET - 140 | Waiver: Y (CBSE, ICSE - 75%, Stateboard - 75%)',
  },
  {
    name: 'University of Bristol',
    logo: '/images/universities/partners/university-of-bristol.png',
    city: 'Bristol, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MB ChB Medicine',
    tuitionFeeRange: '£45,800 / yr (Total: £229,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 38, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 78, Toefl - 103 | Waiver: Y (CBSE, ICSE - 85%, Stateboard - 95%)',
  },
  {
    name: 'University of Leeds',
    logo: '/images/universities/partners/university-of-leeds.png',
    city: 'Leeds, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine and Surgery MBChB',
    tuitionFeeRange: '£50,500 / yr (Total: £252,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 74, Toefl - 103 | Waiver: Y (CBSE, ICSE - 85%, Stateboard - 95%)',
  },
  {
    name: 'University of Liverpool',
    logo: '/images/universities/partners/university-of-liverpool.png',
    city: 'Liverpool, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine and Surgery MBChB',
    tuitionFeeRange: '£50,000 / yr (Total: £250,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 64, Toefl - 95, DET - 110 | Waiver: Y (CBSE, ICSE - 75%, Stateboard - 85%)',
  },
  {
    name: 'Cardiff University',
    logo: '/images/universities/partners/cardiff-university.png',
    city: 'Cardiff, Wales',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine (MBBCh)',
    tuitionFeeRange: '£47,450 / yr (Total: £237,250)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 100',
  },
  {
    name: 'University of Dundee',
    logo: '/images/universities/partners/university-of-dundee.png',
    city: 'Dundee, Scotland',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBChB',
    tuitionFeeRange: '£57,600 / yr (Total: £288,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 95',
  },
  {
    name: 'University of St Andrews',
    logo: '/images/universities/partners/university-of-st-andrews.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'BSc in Medicine',
    tuitionFeeRange: '£49,920 / yr (Total: £249,600)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 38, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 95',
  },
  {
    name: 'University of Plymouth',
    logo: '/images/universities/partners/university-of-plymouth.png',
    city: 'Plymouth, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Bachelor of Medicine, Bachelor of Surgery',
    tuitionFeeRange: '£43,175 / yr (Total: £215,875)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAB, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 75, Toefl - 110, DET - 140 | Waiver: Y (CBSE, ICSE - 75%, Stateboard - 85%)',
  },
  {
    name: 'Aston University',
    logo: '/images/universities/partners/aston-university.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBChB',
    tuitionFeeRange: '£47,000 / yr (Total: £235,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAB, IB - 37, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 95 | Waiver: Y (CBSE, ICSE - 75%, Stateboard - 85%)',
  },
  {
    name: 'Lancaster University',
    logo: '/images/universities/partners/Lancaster-University.webp',
    city: 'Lancaster, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine and Surgery MBChB',
    tuitionFeeRange: '£50,100 / yr (Total: £250,500)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 95 | Waiver: Y (CBSE, ICSE - 70%, Stateboard - 80%)',
  },
  {
    name: 'Swansea University',
    logo: '/images/universities/partners/swansea-university.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine (Graduate Entry), MB BCh',
    tuitionFeeRange: '£50,750 / yr (Total: £253,750)',
    ucatNeet: 'Exam: UCAT/GAMSAT | 12th: 70%, 2:1 in Bachelors...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 96',
  },
  {
    name: 'University of Warwick',
    logo: '/images/universities/partners/university-of-warwick.png',
    city: 'Coventry, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MB ChB (Graduate Entry)',
    tuitionFeeRange: '£40,498 / yr (Total: £202,490)',
    ucatNeet: 'Exam: UCAT/GAMSAT | 12th: 70%, 2:1 in Bachelors...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 96',
  },
  {
    name: 'Ulster University',
    logo: '/images/universities/partners/ulster-university.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS (Graduate Entry)',
    tuitionFeeRange: '£31,704 / yr (Total: £158,520)',
    ucatNeet: 'Exam: UCAT/GAMSAT | 12th: 70%, 2:1 in Bachelors...',
    ieltsScore: 'IELTS - 7.5, Pearson - 75, Toefl - 110',
  },
  {
    name: 'University of Worcester',
    logo: '/images/universities/partners/university-of-worcester.png',
    city: 'Worcester, England',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine (Graduate Entry) MBChB',
    tuitionFeeRange: '£39,440 / yr (Total: £197,200)',
    ucatNeet: 'Exam: UCAT/GAMSAT | 12th: 70%, 2:1 in Bachelors...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 96',
  },
  {
    name: 'Hull York Medical School',
    logo: '/images/universities/partners/hull-york-medical-school.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MB BS Medicine',
    tuitionFeeRange: '£49,750 / yr (Total: £248,750)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 35, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 73, Toefl - 105 | Waiver: Y (CBSE, ICSE - 70%, Stateboard - 80%)',
  },
  {
    name: 'University of Kent',
    logo: '/images/universities/partners/university-of-kent.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'BM BS Medicine',
    tuitionFeeRange: '£38,000 – £48,000 / year',
    ucatNeet: 'No UCAT Required · Direct Entry | 12th: A Level - AAA, IB - 34, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7.5, Pearson - 73, Toefl - 105 | Waiver: Y (CBSE, ICSE - 70%, Stateboard - 80%)',
  },
  {
    name: 'University of Chester',
    logo: '/images/universities/partners/university-of-chester.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'MBChB (Graduate Entry)',
    tuitionFeeRange: '£36,800 / yr (Total: £184,000)',
    ucatNeet: 'Exam: UCAT/GAMSAT | 12th: 70%, 2:1 in Bachelors...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 96',
  },
  {
    name: 'St Mary\'s University, Twickenham',
    logo: '/images/universities/partners/st-marys-university-twickenham.png',
    city: 'United Kingdom',
    worldRank: 'GMC & WHO Recognized',
    medicalRank: 'Accreditation: GMC',
    popularCourse: 'Medicine MBBS',
    tuitionFeeRange: '£48,000 / yr (Total: £240,000)',
    ucatNeet: 'Exam: UCAT | 12th: A Level - AAA, IB - 36, CBSE, CISCE...',
    ieltsScore: 'IELTS - 7, Pearson - 76, Toefl - 96',
  },
];

export const UK_SCHOLARSHIPS: UkScholarship[] = [
  {
    name: 'Chevening Scholarships (UK Government)',
    type: 'Government Full Ride',
    amount: '100% Tuition Fees + Monthly Living Stipend + Flights',
    eligibility: "Indian graduates with 2+ years work experience & strong leadership record applying for 1-year Master's.",
    deadline: 'Early November annually',
  },
  {
    name: 'Commonwealth Scholarships',
    type: 'Government Funded',
    amount: '100% Tuition Waiver + Return Airfare + Monthly Living Allowance',
    eligibility: 'Citizens of Commonwealth countries (including India) with strong undergraduate academic record (First Class).',
    deadline: 'December annually',
  },
  {
    name: 'GREAT Scholarships (British Council)',
    type: 'British Council & UK Universities',
    amount: '£10,000 towards 1-year postgraduate tuition fees',
    eligibility: 'Indian passport holders with an offer for a 1-year postgraduate course at participating UK universities.',
    deadline: 'March – May annually',
  },
  {
    name: "Vice-Chancellor's International Excellence Awards",
    type: 'University Merit',
    amount: '£3,000 – £8,000 tuition fee waiver',
    eligibility: 'Awarded automatically or via short application to high-achieving undergraduate and postgraduate students (75%+).',
    deadline: 'Rolling with university offer',
  },
  {
    name: 'NHS Foundation Trust Medical Bursaries',
    type: 'Healthcare & Clinical Training',
    amount: '£1,000 – £5,000 / year clinical subsidy',
    eligibility: 'Enrolled medical students entering hospital rotation years at partnered UK medical schools.',
    deadline: 'Allocated during clinical years',
  },
  {
    name: 'Early Bird Tuition Deposit Discounts',
    type: 'Fee Concession',
    amount: '£1,000 – £2,500 direct deduction',
    eligibility: 'Students who accept their unconditional offer and pay their initial tuition deposit before designated deadline.',
    deadline: 'May – July annually',
  },
];

export const UK_LIVING_COSTS: UkLivingCostItem[] = [
  {
    category: 'Student Accommodation (Single Room / PBSA)',
    londonGbp: '£800 – £1,200',
    outerLondonGbp: '£450 – £750',
    inrEstimate: '₹47,000 – ₹1,25,000 / mo',
  },
  {
    category: 'Food, Groceries & Dining',
    londonGbp: '£200 – £300',
    outerLondonGbp: '£150 – £220',
    inrEstimate: '₹15,000 – ₹31,000 / mo',
  },
  {
    category: 'Local Transport (Student Oyster / Railcard)',
    londonGbp: '£80 – £140',
    outerLondonGbp: '£40 – £70',
    inrEstimate: '₹4,200 – ₹14,500 / mo',
  },
  {
    category: 'Utilities, Gas, Electricity & Mobile Internet',
    londonGbp: '£50 – £90',
    outerLondonGbp: '£40 – £70',
    inrEstimate: '₹4,200 – ₹9,400 / mo',
  },
  {
    category: 'Books, Clinical Supplies, Stethoscope & Attire',
    londonGbp: '£40 – £70',
    outerLondonGbp: '£30 – £60',
    inrEstimate: '₹3,100 – ₹7,300 / mo',
  },
  {
    category: 'Leisure, Fitness & Personal Expenses',
    londonGbp: '£100 – £180',
    outerLondonGbp: '£60 – £120',
    inrEstimate: '₹6,300 – ₹18,900 / mo',
  },
  {
    category: 'ESTIMATED TOTAL MONTHLY OUTLAY',
    londonGbp: '£1,270 – £1,980',
    outerLondonGbp: '£770 – £1,290',
    inrEstimate: '₹80,000 – ₹1,80,000 / mo',
  },
  {
    category: 'Official UKVI 9-Month Maintenance Proof',
    londonGbp: '£12,006 (£1,334 / mo)',
    outerLondonGbp: '£9,207 (£1,023 / mo)',
    inrEstimate: '₹9.6 Lakhs – ₹12.6 Lakhs (Held 28 days)',
  },
];

export const UK_CONSULTANTS: UkConsultant[] = [
  {
    name: 'Dr. Ajay Suresh',
    photo: '/images/counselors/advisor-ajay-ai.jpg',
    title: 'Lead UK Medical Admissions Director',
    experience: '12+ Years Experience · 1,400+ UK Placements',
    bio: 'Oversees medical school candidate profiling, UCAT strategic scoring, and direct liaison with Russell Group admissions directors and NHS foundation training coordinators.',
    tags: ['MBBS Admissions', 'UCAT Prep', 'Russell Group', 'CAS & Visa'],
  },
  {
    name: 'Sanjay Krishnan',
    photo: '/images/counselors/advisor-sanjay-ai.jpg',
    title: 'Senior Academic Counselor & Visa Specialist',
    experience: '9+ Years Experience · 1,100+ Visas Approved',
    bio: 'Specialist in 70-Point UK Student Route Visas, 28-day financial compliance audits, CAS issuance, and post-study Graduate Route career planning.',
    tags: ['Student Visa', '28-Day Rule', 'Postgraduate MSc', 'Graduate Route'],
  },
  {
    name: 'Dr. Swethaa Raman',
    photo: '/images/counselors/advisor-swethaa-ai.jpg',
    title: 'Senior Clinical Mentor & GMC Pathway Advisor',
    experience: '8+ Years Experience · 950+ Doctors Mentored',
    bio: 'Guides international medical graduates through GMC provisional registration, UKMLA / PLAB blueprints, NHS Foundation Programme allocations, and clinical observerships.',
    tags: ['GMC Registration', 'NHS Foundation (FY1/FY2)', 'UKMLA / PLAB', 'Doctor Mentorship'],
  },
];

export const UK_FAQS: UkFaqItem[] = [
  {
    question: 'Can Indian students study MBBS in the UK with NEET scores?',
    answer: 'Yes! Qualifying NEET is mandatory for Indian students intending to practice in India upon graduation under NMC Foreign Medical Graduate regulations. UK universities evaluate your 12th CBSE/ICSE board marks in Physics, Chemistry, and Biology (typically 80%–85%+), your UCAT score, and your personal statement. Qualifying NEET ensures full NMC eligibility when you return to India.',
    isOpen: true,
  },
  {
    question: 'Is UCAT mandatory for admission to UK medical schools?',
    answer: 'For almost all undergraduate MBBS / MBChB programs in the UK, the University Clinical Aptitude Test (UCAT) is mandatory. It tests verbal reasoning, decision making, quantitative reasoning, abstract reasoning, and situational judgement. Our in-house medical test prep team prepares students specifically for the UCAT to reach top percentiles.',
  },
  {
    question: 'Can I study in the UK without IELTS or TOEFL?',
    answer: 'Yes! Numerous leading UK universities offer an English language requirement waiver if you scored 70% or higher in English in your 12th standard (CBSE, ICSE, or select state boards) or completed your prior degree with English as the medium of instruction. Our admissions team will identify universities where you qualify for an immediate waiver.',
  },
  {
    question: 'What is the 28-day financial proof rule for the UK Student Visa?',
    answer: 'The UK Visas and Immigration (UKVI) requires that you demonstrate sufficient funds to cover your first year’s remaining tuition fees plus 9 months of living expenses (£12,006 for London or £9,207 outside London). These funds must remain untouched in an acceptable bank account for a continuous period of at least 28 consecutive days, ending within 31 days of your visa application date.',
  },
  {
    question: 'What is the UK Graduate Route Post-Study Work Permit?',
    answer: 'The Graduate Route allows international students who complete an undergraduate degree (BSc, MBBS) or Master’s (MSc, MPH, MBA) in the UK to stay and work for 2 full years without needing a sponsor employer. Doctoral (PhD) graduates receive 3 years. You can work in any role, at any skill level, or prepare for NHS specialty training, before switching into a Skilled Worker Visa.',
  },
  {
    question: 'Are international medical graduates guaranteed a place in the NHS Foundation Programme?',
    answer: 'Graduates from recognized UK medical schools with primary medical qualifications (MBBS / MBChB) are eligible for provisional GMC registration and routinely apply for the 2-Year NHS Foundation Programme (FY1 & FY2) through the UK Foundation Programme Office (UKFPO). This offers paid clinical training with starting salaries of £32,398–£37,303 in FY1, progressing higher in FY2.',
  },
  {
    question: 'How many hours can I work part-time as a student in the UK?',
    answer: 'On a standard UK Student Visa, full-time university degree students are legally permitted to work up to 20 hours per week during term time and full-time (up to 40 hours per week) during official vacation breaks and holidays. The UK National Living Wage is £11.44 per hour, enabling students to comfortably earn £700–£900 per month towards daily expenses.',
  },
  {
    question: 'How do tuition fees in the UK compare between 1-year Master’s and 2-year programs in the US?',
    answer: 'Because most Master’s degrees in the UK take only 1 calendar year (12 months) rather than 2 years in the USA or Canada, students save an entire year of living expenses and tuition fees. Total UK Master’s tuition typically ranges from £12,000 to £25,000, compared to $60,000–$100,000+ for 2-year programs elsewhere, plus you enter the workforce a full year earlier.',
  },
  {
    question: 'How does MBBS.NET assist students throughout the UK admissions and visa journey?',
    answer: 'MBBS.NET provides end-to-end 100% free premium overseas support: profile evaluation, UCAS application handling, SOP and personal statement editing, UCAT preparation, university scholarship applications, education loan sanctioning without collateral, 70-point visa documentation, and pre-departure clinical orientation.',
  },
];

export const UK_BRANCHES: UkBranch[] = [
  {
    id: 'chennai',
    city: 'Chennai (Global HQ)',
    isHq: true,
    address: 'No. 32/1, 2nd Floor, Nelson Manickam Road, Aminjikarai, Chennai, Tamil Nadu 600029',
    phone: '+91 78100 28959',
    email: 'chennai@mbbs.net',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5348984949576!2d80.2198!3d13.0674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA0JzAyLjYiTiA4MMKwMTMnMTEuMyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
  {
    id: 'bangalore',
    city: 'Bangalore',
    address: '5th Floor, Prestige Meridian, MG Road, Ashok Nagar, Bengaluru, Karnataka 560001',
    phone: '+91 80456 78901',
    email: 'bangalore@mbbs.net',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9733!2d77.6083!3d12.9754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzMxLjQiTiA3N8KwMzYnMzAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    address: '4th Floor, Jubilee Towers, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    phone: '+91 40678 90123',
    email: 'hyderabad@mbbs.net',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.6341!2d78.4069!3d17.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzU3LjQiTiA3OMKwMjQnMjQuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    address: 'Unit 702, Trade Avenue, Saki Vihar Road, Andheri East, Mumbai, Maharashtra 400072',
    phone: '+91 22678 90456',
    email: 'mumbai@mbbs.net',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.754!2d72.8833!3d19.1167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzAwLjEiTiA3MsKwNTInNTkuOSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
  {
    id: 'coimbatore',
    city: 'Coimbatore',
    address: '2nd Floor, Classic Towers, Trichy Road, Ramanathapuram, Coimbatore, Tamil Nadu 641045',
    phone: '+91 42245 67890',
    email: 'coimbatore@mbbs.net',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.321!2d76.9944!3d11.0012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAwJzA0LjMiTiA3NsKwNTknMzkuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
  {
    id: 'kochi',
    city: 'Kochi',
    address: '3rd Floor, Express House, Banerji Road, Kaloor, Kochi, Kerala 682017',
    phone: '+91 48456 78901',
    email: 'kochi@mbbs.net',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.321!2d76.2912!3d9.9912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTknMjguMyJOIDc2wrAxNycyOC4zIkU!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
  {
    id: 'delhi',
    city: 'Delhi NCR',
    address: '8th Floor, Gopal Das Bhawan, 28 Barakhamba Road, Connaught Place, New Delhi 110001',
    phone: '+91 11456 78901',
    email: 'delhi@mbbs.net',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.912!2d77.2281!3d28.6291!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjhCsDM3JzQ0LjgiTiA3N8KwMTMnNDEuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
];
