import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  ViewChild,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface WorkflowStep {
  readonly id: number;
  readonly setIndex: number;
  readonly stageNumber: string;
  readonly stageTag: string;
  readonly title: string;
  readonly description: string;
  readonly leadContext: string;
}

export const HOW_WE_WORK_STEPS: readonly WorkflowStep[] = [
  // Set 1: Discovery & Shortlisting
  {
    id: 1,
    setIndex: 0,
    stageNumber: '01',
    stageTag: 'Evaluation',
    title: 'Profile Evaluation',
    description:
      'Understanding your goals, academic history, NEET scores & affordability is the first step in deciding the country, universities, and courses that best suit your profile.',
    leadContext: 'Profile Evaluation Inquiry',
  },
  {
    id: 2,
    setIndex: 0,
    stageNumber: '02',
    stageTag: 'Curriculum',
    title: 'Course Selection',
    description:
      'As there are thousands of medical and clinical programs worldwide, our experts help you choose the right program that aligns with your interests and long-term career aspirations.',
    leadContext: 'Course Selection Guidance',
  },
  {
    id: 3,
    setIndex: 0,
    stageNumber: '03',
    stageTag: 'Institutions',
    title: 'University Shortlisting',
    description:
      'Shortlisting WHO, NMC & ECFMG-recognized medical universities based on your preferences, finding the perfect institution that matches your clinical training requirements.',
    leadContext: 'University Shortlisting Request',
  },

  // Set 2: Documentation & Applications
  {
    id: 4,
    setIndex: 1,
    stageNumber: '04',
    stageTag: 'Drafting',
    title: 'SOP, LOR Crafting',
    description:
      'Writing an impactful medical Statement of Purpose, recommendation letters & resume is crucial; we ensure your documents clearly reflect your academic dedication and clinical promise.',
    leadContext: 'SOP & LOR Crafting Assistance',
  },
  {
    id: 5,
    setIndex: 1,
    stageNumber: '05',
    stageTag: 'Filing',
    title: 'Application Filing',
    description:
      'Error-free international university applications are our forte. We inspect specific entry criteria for every faculty and guarantee timely submission before admission deadlines.',
    leadContext: 'Application Filing Support',
  },
  {
    id: 6,
    setIndex: 1,
    stageNumber: '06',
    stageTag: 'Preparation',
    title: 'Admission Interview',
    description:
      'As admissions interviews are a decisive benchmark for prestigious medical colleges, our advisors coach you with comprehensive mock sessions and proven interview strategies.',
    leadContext: 'Admission Interview Coaching',
  },

  // Set 3: Tracking & Financial Support
  {
    id: 7,
    setIndex: 2,
    stageNumber: '07',
    stageTag: 'Admissions',
    title: 'Application Follow up',
    description:
      'Our dedicated team continuously tracks your admission status, answers formal queries from international university desks, and secures your official invitation letter promptly.',
    leadContext: 'Application Tracking Follow-up',
  },
  {
    id: 8,
    setIndex: 2,
    stageNumber: '08',
    stageTag: 'Financing',
    title: 'Scholarship Guidance',
    description:
      'Studying medicine abroad can be made affordable with merit-based, state, and institutional medical scholarships; we identify all financial grants you are eligible for.',
    leadContext: 'Scholarship Guidance Inquiry',
  },
  {
    id: 9,
    setIndex: 2,
    stageNumber: '09',
    stageTag: 'Banking',
    title: 'Education Loan',
    description:
      'We partner with premier nationalized and private banking institutions to help you secure collateral and non-collateral medical education loans at competitive interest rates.',
    leadContext: 'Education Loan Assistance',
  },

  // Set 4: Visa, Travel & Settlement
  {
    id: 10,
    setIndex: 3,
    stageNumber: '10',
    stageTag: 'Embassy',
    title: 'Visa Guidance',
    description:
      'Our international visa wing manages your student visa documentation, financial affidavit proof, apostille verifications, and embassy submission packages with 99%+ success rate.',
    leadContext: 'Visa Guidance Inquiry',
  },
  {
    id: 11,
    setIndex: 3,
    stageNumber: '11',
    stageTag: 'Mock Prep',
    title: 'Visa Interview',
    description:
      'Visa interviews can be challenging; our certified immigration specialists prepare you with real-time embassy mock question rounds so you step into the consulate with confidence.',
    leadContext: 'Visa Interview Preparation',
  },
  {
    id: 12,
    setIndex: 3,
    stageNumber: '12',
    stageTag: 'Arrival',
    title: 'Travel & Accommodation',
    description:
      'When you are ready to depart, we provide pre-departure briefings, discounted student flights, foreign exchange cards, airport pickups, and safe campus hostel accommodations.',
    leadContext: 'Travel & Accommodation Assistance',
  },
];

@Component({
  selector: 'app-how-we-work',
  imports: [],
  templateUrl: './how-we-work.html',
  styleUrl: './how-we-work.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowWeWork {
  readonly steps = HOW_WE_WORK_STEPS;
  readonly totalSets = 4;
  readonly activeSetIndex = signal(0);
  readonly showAllGrid = signal(false);

  // Video State
  @ViewChild('workVideoElement') videoElement?: ElementRef<HTMLVideoElement>;
  readonly isVideoPlaying = signal(false);
  readonly videoPoster = '/images/test-prep-video-placeholder.png';
  readonly videoUrl = ''; // Ready for future user video file upload

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  // Carousel Controls
  nextSet(): void {
    const next = (this.activeSetIndex() + 1) % this.totalSets;
    this.activeSetIndex.set(next);
  }

  prevSet(): void {
    const prev = (this.activeSetIndex() - 1 + this.totalSets) % this.totalSets;
    this.activeSetIndex.set(prev);
  }

  goToSet(index: number): void {
    if (index >= 0 && index < this.totalSets) {
      this.activeSetIndex.set(index);
    }
  }

  toggleShowAll(): void {
    this.showAllGrid.update((val) => !val);
  }

  get currentSetSteps(): WorkflowStep[] {
    const idx = this.activeSetIndex();
    return this.steps.filter((s) => s.setIndex === idx);
  }

  // Video Trigger (toggles player if URL configured; no pop-up)
  toggleVideo(): void {
    if (this.videoUrl && this.videoElement) {
      const vid = this.videoElement.nativeElement;
      if (vid.paused) {
        vid.play().catch(() => {});
        this.isVideoPlaying.set(true);
      } else {
        vid.pause();
        this.isVideoPlaying.set(false);
      }
    }
  }

  // Talk to Expert: Directs user to on-page expert callback consultation banner
  onTalkToExpert(step?: WorkflowStep): void {
    if (isPlatformBrowser(this.platformId)) {
      const target =
        document.querySelector('app-expert-callback-banner') ||
        document.getElementById('expert-callback');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const phoneInput = target.querySelector<HTMLInputElement>(
          'input.phone-digits-field, input[type="tel"]'
        );
        if (phoneInput) {
          setTimeout(() => phoneInput.focus(), 500);
        }
      }
    }
  }
}
