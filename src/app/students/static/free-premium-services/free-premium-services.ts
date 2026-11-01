import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  Inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface ServiceDetail {
  readonly id: number;
  readonly stageNumber: string;
  readonly stageTag: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly bulletPoints: readonly string[];
  readonly faqs: readonly { readonly question: string; readonly answer: string }[];
}

export const FREE_PREMIUM_SERVICES: readonly ServiceDetail[] = [
  {
    id: 1,
    stageNumber: '01',
    stageTag: 'Evaluation',
    title: 'Profile Evaluation',
    tagline: 'Comprehensive academic, NEET & budget assessment',
    description:
      'To initiate your medical study abroad journey, our first step is to conduct a 360-degree analysis of your profile, encompassing your 12th PCB percentage, NEET qualification score, career aspirations, and financial preferences. This enables us to recommend medical universities that perfectly align with your goals.',
    bulletPoints: [
      'In-depth 12th standard PCB and NEET score qualification check',
      'Country suitability matching based on climate, language, and budget',
      'WHO, NMC, ECFMG & WFME regulatory eligibility verification',
      'Tailored consultation engaging students and parents',
    ],
    faqs: [
      {
        question: 'Can I study MBBS abroad if I just qualified for NEET?',
        answer:
          'Yes! Passing the NEET cutoff score is completely sufficient to pursue MBBS abroad in NMC-approved international universities.',
      },
    ],
  },
  {
    id: 2,
    stageNumber: '02',
    stageTag: 'Curriculum',
    title: 'Course Selection',
    tagline: 'Right clinical specialization & degree pathway',
    description:
      'With thousands of medical and clinical programs worldwide (MD, MBBS, General Medicine), our senior medical counsellors help you navigate curriculum differences, clinical rotation hospital networks, medium of instruction, and post-graduation licensing pathways in India, UK, USA, and Europe.',
    bulletPoints: [
      'Evaluation of English-medium vs bilingual curricula',
      'Clinical rotation hours and hands-on cadaver dissection access',
      'Licensing examination preparation (NExT, USMLE, PLAB) alignment',
      'Course duration compliance with NMC Gazette (54 months + 12 months internship)',
    ],
    faqs: [
      {
        question: 'Are all overseas MBBS degrees recognized in India?',
        answer:
          'Only universities that strictly follow NMC regulations (English medium, 54-month duration, clinical internship) are eligible for the NExT exam in India. We only shortlist 100% compliant institutions.',
      },
    ],
  },
  {
    id: 3,
    stageNumber: '03',
    stageTag: 'Institutions',
    title: 'University Shortlisting',
    tagline: 'WHO, NMC & ECFMG-approved institution matching',
    description:
      'We curate a personalized list of accredited medical universities across top study destinations like Russia, Georgia, Kazakhstan, Uzbekistan, Philippines, and Europe based on ranking, student-to-teacher ratio, campus safety, hostel facilities, and fee affordability.',
    bulletPoints: [
      'Rigorous verification of university international accreditations',
      'Affiliated multi-specialty teaching hospital bed capacity analysis',
      'On-campus Indian mess, food safety, and separate hostel facilities',
      'Transparent tuition fee structure with zero hidden agent markups',
    ],
    faqs: [
      {
        question: 'How many universities do you shortlist for each applicant?',
        answer:
          'We provide a curated matrix of 3 to 5 top-tier universities matching your budget, preferred region, and admission chances.',
      },
    ],
  },
  {
    id: 4,
    stageNumber: '04',
    stageTag: 'Drafting',
    title: 'SOP, LOR Crafting',
    tagline: 'High-impact personal statements & academic references',
    description:
      'Writing an impactful medical Statement of Purpose (SOP) and obtaining strong Letters of Recommendation (LOR) is crucial for top medical universities. Our specialized editorial team guides you to highlight your passion for medicine, science projects, and healthcare volunteer experience.',
    bulletPoints: [
      'Personalized 1-on-1 SOP brainstorming with medical education editors',
      'Plagiarism-free, compelling statement highlighting your clinical aptitude',
      'Formatted academic Letters of Recommendation from school mentors',
      'Strict adherence to university-specific formatting guidelines',
    ],
    faqs: [
      {
        question: 'Do all medical universities require an SOP?',
        answer:
          'Most top-ranked European and international universities mandate a personal statement to evaluate your motivation and commitment to medical study.',
      },
    ],
  },
  {
    id: 5,
    stageNumber: '05',
    stageTag: 'Filing',
    title: 'Application Filing',
    tagline: '100% error-free international admissions filing',
    description:
      'Submitting applications to foreign medical faculties requires meticulous accuracy. We handle the complete documentation package, certified translations, notarizations, eligibility certificates, and deadline tracking directly with university admissions offices.',
    bulletPoints: [
      'Flawless document verification and eligibility dossier compilation',
      'Official document translation and apostille liaison',
      'Direct filing through official university partner portals',
      'Proactive deadline and seat reservation management',
    ],
    faqs: [
      {
        question: 'Are there application fees for university submission?',
        answer:
          'While official university registration fees go directly to the institution, all MBBS.net counselling, filing, and processing services are 100% free.',
      },
    ],
  },
  {
    id: 6,
    stageNumber: '06',
    stageTag: 'Preparation',
    title: 'Admission Interview',
    tagline: 'Mock interview coaching & faculty entrance prep',
    description:
      'When medical university entrance exams or admissions board interviews are required, our expert mentors conduct intensive 1-on-1 mock sessions covering biology, chemistry fundamentals, ethical medical scenarios, and confident self-presentation.',
    bulletPoints: [
      'Realistic mock interviews modeled after university panel formats',
      'Comprehensive question banks with past entrance trends',
      'Feedback on voice projection, articulation, and medical ethics responses',
      'Confidence building and anxiety management strategies',
    ],
    faqs: [
      {
        question: 'What kind of questions are asked in medical admission interviews?',
        answer:
          'Panels evaluate your motivation to pursue medicine, foundational science knowledge, ethical judgment, and communication skills.',
      },
    ],
  },
  {
    id: 7,
    stageNumber: '07',
    stageTag: 'Admissions',
    title: 'Application Follow up',
    tagline: 'Real-time status tracking & admission letter issuance',
    description:
      'Our dedicated admissions desk liaises daily with university international offices to fast-track document reviews, resolve faculty queries, and ensure prompt issuance of your official Admission Letter and Ministry Invitation Letter.',
    bulletPoints: [
      'Dedicated case manager assigned to your application profile',
      'Direct liaison with university foreign affairs departments',
      'Immediate resolution of any documentation inquiries',
      'Guaranteed secure delivery of your original Ministry Invitation',
    ],
    faqs: [
      {
        question: 'How long does it take to receive an official admission letter?',
        answer:
          'Typically between 5 to 14 working days, depending on the country and university admissions schedule.',
      },
    ],
  },
  {
    id: 8,
    stageNumber: '08',
    stageTag: 'Financing',
    title: 'Scholarship Guidance',
    tagline: 'Merit-based & institutional medical scholarship discovery',
    description:
      'Studying medicine abroad can be made even more affordable. We screen your academic credentials against government bilateral grants, university tuition discount schemes, and merit scholarships, guiding you through the complete grant application.',
    bulletPoints: [
      'Comprehensive database of international medical scholarships',
      'Eligibility screening for tuition waiver programs',
      'Assistance in crafting compelling scholarship essay submissions',
      'Guaranteed timely filing for high-competition grant deadlines',
    ],
    faqs: [
      {
        question: 'Can Indian students get scholarships for MBBS abroad?',
        answer:
          'Yes! Several universities offer merit discounts of 10% to 50% on tuition fees for students with high 12th board and NEET scores.',
      },
    ],
  },
  {
    id: 9,
    stageNumber: '09',
    stageTag: 'Banking',
    title: 'Education Loan',
    tagline: 'Low-interest nationalized & private bank loan liaison',
    description:
      'We partner with premier Indian banks (SBI, BoB, Canara Bank) and NBFCs (Avanse, HDFC Credila) to help you secure collateral and non-collateral medical education loans covering tuition fees, hostel, and travel at preferential rates.',
    bulletPoints: [
      'Guidance on collateral vs non-collateral medical student loan options',
      'Official university fee structure endorsement letters for banking approval',
      'Fast-track file processing through bank education loan desks',
      'Transparent advice on interest subsidy and moratorium repayment periods',
    ],
    faqs: [
      {
        question: 'Do Indian banks provide loans for studying medicine abroad?',
        answer:
          'Yes! Public and private banks provide education loans up to 1.5 Crores for recognized medical universities abroad.',
      },
    ],
  },
  {
    id: 10,
    stageNumber: '10',
    stageTag: 'Embassy',
    title: 'Visa Guidance',
    tagline: 'Apostille, financial documentation & embassy filing with 99%+ success',
    description:
      'Our specialized student visa wing manages your complete visa dossier—including MEA apostille, medical fitness certificates, HIV test verifications, financial solvency affidavits, and embassy appointment scheduling.',
    bulletPoints: [
      'Complete checklist and verification of embassy-required documents',
      'Ministry of External Affairs (MEA) apostille and translation coordination',
      'Financial affidavit, bank balance certificate, and sponsorship verification',
      '99.4%+ historical student visa approval rate across all destination countries',
    ],
    faqs: [
      {
        question: 'How long does a student visa take to process?',
        answer:
          'Depending on the embassy, student visa stamping takes between 10 to 25 working days after submitting biometric and original documents.',
      },
    ],
  },
  {
    id: 11,
    stageNumber: '11',
    stageTag: 'Mock Prep',
    title: 'Visa Interview',
    tagline: 'Embassy mock interviews with certified immigration advisors',
    description:
      'Visa consulate interviews can be intimidating. Our immigration specialists coach you through live simulated embassy interviews, preparing you with answers on course rationale, financial legitimacy, post-graduation plans, and campus lifestyle.',
    bulletPoints: [
      'Simulated consular officer interview rounds with real past questions',
      'Coaching on financial documentation explanation and career intent',
      'Posture, dress code, and spoken English communication guidance',
      'Detailed pre-interview checklist for consulate appointment day',
    ],
    faqs: [
      {
        question: 'Is a personal interview mandatory for all countries?',
        answer:
          'Some countries require in-person consulate interviews, while others only conduct document verification. We prepare you thoroughly for either scenario.',
      },
    ],
  },
  {
    id: 12,
    stageNumber: '12',
    stageTag: 'Arrival',
    title: 'Travel & Accommodation',
    tagline: 'Group student departures, campus hostel allocation & airport reception',
    description:
      'Your journey continues until you are safely settled. We organize group flights with student luggage allowances, accompany students on departure day, provide airport pickups, assist with campus hostel registration, SIM cards, bank accounts, and local police registration.',
    bulletPoints: [
      'Discounted group airline tickets with extra student baggage allowances',
      'Accompanied travel batch with MBBS.net representatives',
      'Airport reception and safe transfer directly to university hostels',
      'Local SIM card setup, medical insurance, and police residency registration',
    ],
    faqs: [
      {
        question: 'Does someone meet students when they arrive at the foreign airport?',
        answer:
          'Yes! Our on-ground coordinators welcome students at the destination airport, provide bus transfers, and assist with immediate hostel check-in.',
      },
    ],
  },
];

@Component({
  selector: 'app-free-premium-services',
  imports: [RouterLink],
  templateUrl: './free-premium-services.html',
  styleUrl: './free-premium-services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FreePremiumServices {
  readonly services = FREE_PREMIUM_SERVICES;

  // Pop-up Modal State (Matching User Reference Image)
  readonly isExpertModalOpen = signal(false);
  readonly selectedService = signal<ServiceDetail | null>(null);
  readonly mobileNumber = signal('');
  readonly callbackSubmitted = signal(false);
  readonly callbackError = signal('');

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  scrollToService(serviceId: number): void {
    if (isPlatformBrowser(this.platformId)) {
      const el = document.getElementById(`service-stage-${serviceId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  openExpertModal(service?: ServiceDetail): void {
    if (service) {
      this.selectedService.set(service);
    } else {
      this.selectedService.set(null);
    }
    this.callbackSubmitted.set(false);
    this.callbackError.set('');
    this.mobileNumber.set('');
    this.isExpertModalOpen.set(true);
  }

  closeExpertModal(): void {
    this.isExpertModalOpen.set(false);
    this.callbackError.set('');
  }

  submitCallbackRequest(event: SubmitEvent): void {
    event.preventDefault();
    const cleaned = this.mobileNumber().trim().replace(/\D/g, '');

    if (!cleaned || cleaned.length < 10) {
      this.callbackError.set('Please enter a valid 10-digit mobile number');
      return;
    }

    this.callbackError.set('');
    this.callbackSubmitted.set(true);
    this.mobileNumber.set('');
  }

  @HostListener('document:keydown.escape')
  handleEscape(): void {
    if (this.isExpertModalOpen()) {
      this.closeExpertModal();
    }
  }
}
