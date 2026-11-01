import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CseService } from '../../../../../shared/services/cse.service';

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
    stageTag: 'Scholarship',
    title: 'Scholarship Guidance',
    description:
      'We guide you with institutional scholarship forms, merit essays, and fee concession waivers that maximize your profile visibility and ease your overall tuition expenses.',
    leadContext: 'Scholarship Guidance Request',
  },
  {
    id: 9,
    setIndex: 2,
    stageNumber: '09',
    stageTag: 'Finance',
    title: 'Education Loan',
    description:
      'Our banking partners help you choose competitive nationalized or private lenders, prepare paperwork, and negotiate favorable interest rates for seamless education financing.',
    leadContext: 'Education Loan Assistance',
  },

  // Set 4: Visas & Relocation
  {
    id: 10,
    setIndex: 3,
    stageNumber: '10',
    stageTag: 'Immigration',
    title: 'Visa Guidance',
    description:
      'We assist you in securing your student visa by compiling official embassy dossiers, financial proofs, apostilles, and ministry clearances to maintain our 100% visa success rate.',
    leadContext: 'Visa Guidance Inquiry',
  },
  {
    id: 11,
    setIndex: 3,
    stageNumber: '11',
    stageTag: 'Mock Prep',
    title: 'Visa Interview',
    description:
      'Visa consular interviews are critical for several destinations. Our specialists train you through realistic 1-on-1 mock drills to face embassy officers with complete confidence.',
    leadContext: 'Visa Interview Training',
  },
  {
    id: 12,
    setIndex: 3,
    stageNumber: '12',
    stageTag: 'Settlement',
    title: 'Travel & Accommodation',
    description:
      'When you are ready to depart, we provide pre-departure briefings, discounted student flights, foreign exchange cards, airport pickups, and safe campus hostel accommodations.',
    leadContext: 'Travel & Accommodation Assistance',
  },
];

@Component({
  selector: 'app-how-we-work',
  imports: [FormsModule],
  templateUrl: './how-we-work.html',
  styleUrl: './how-we-work.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowWeWork implements OnInit, OnDestroy {
  readonly steps = HOW_WE_WORK_STEPS;
  readonly totalSets = 4;
  readonly activeSetIndex = signal(0);
  readonly showAllGrid = signal(false);

  // Video State
  @ViewChild('workVideoElement') videoElement?: ElementRef<HTMLVideoElement>;
  readonly isVideoPlaying = signal(false);
  readonly videoPoster = '/images/test-prep-video-placeholder.png';
  readonly videoUrl = ''; // Ready for future user video file upload

  // Interactive Callback Modal State (Matching Two-Column Festive Reference Modal)
  readonly isModalOpen = signal(false);
  readonly isSubmitted = signal(false);
  readonly selectedStep = signal<WorkflowStep | null>(null);
  readonly mobileNumber = signal('');
  readonly countryCode = signal('+91');
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');
  readonly submittedPhone = signal('');

  // Toast Notification
  readonly toastMessage = signal('');
  readonly isToastVisible = signal(false);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly cseService: CseService,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const storedPhone = localStorage.getItem('mbbs_abroad_dream_phone');
        if (storedPhone && storedPhone.length === 10) {
          this.mobileNumber.set(storedPhone);
        }
      } catch (err) {
        // Ignore local storage restrictions
      }
    }
  }

  ngOnDestroy(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }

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

  // Video Trigger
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
    } else {
      // If no video URL provided yet, open expert consultation modal
      this.openModal(this.steps[0]);
    }
  }

  // Modal Handlers
  openModal(step?: WorkflowStep): void {
    this.selectedStep.set(step ?? this.steps[0]);
    this.isModalOpen.set(true);
    this.isSubmitted.set(false);
    this.errorMessage.set('');
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  onMobileInput(value: string): void {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    this.mobileNumber.set(digits);
    if (this.errorMessage()) {
      this.errorMessage.set('');
    }
  }

  onSubmitLead(event?: Event): void {
    if (event) {
      event.preventDefault();
    }

    const raw = this.mobileNumber().trim().replace(/\D/g, '');
    if (!raw || raw.length < 10) {
      this.errorMessage.set('Please enter a valid 10-digit mobile number.');
      return;
    }

    this.errorMessage.set('');
    this.isSubmitting.set(true);

    const step = this.selectedStep() ?? this.steps[0];
    const notes = `How We Work Step Inquiry: ${step.title} (Stage ${step.stageNumber}) - ${step.leadContext}`;

    // Submit lead to CSE API with source 'how we work'
    this.cseService
      .submitExpertLead(raw, this.countryCode(), 'how we work', notes)
      .subscribe({
        next: () => {
          this.handleLeadSuccess(raw, step);
        },
        error: (err) => {
          console.warn('How We Work lead submission network fallback:', err);
          this.handleLeadSuccess(raw, step);
        },
      });
  }

  private handleLeadSuccess(rawPhone: string, step: WorkflowStep): void {
    this.isSubmitting.set(false);
    this.isSubmitted.set(true);
    this.submittedPhone.set(rawPhone);

    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('mbbs_abroad_dream_phone', rawPhone);
      } catch (err) {
        // Ignore storage access error
      }
    }

    this.showToast(
      `Consultation booked for ${step.title}! An education advisor will call you on +91 ${rawPhone} shortly.`
    );
  }

  private showToast(msg: string): void {
    this.toastMessage.set(msg);
    this.isToastVisible.set(true);
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.isToastVisible.set(false);
    }, 6000);
  }

  closeToast(): void {
    this.isToastVisible.set(false);
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }
}
