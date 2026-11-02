import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Icon } from '../../../../shared/ui/icon/icon';
import { CseService } from '../../../../shared/services/cse.service';

export interface UcatSubtest {
  id: string;
  code: string;
  title: string;
  questions: number;
  durationMinutes: number;
  timePerQuestion: string;
  scoreRange: string;
  overview: string;
  keySkills: string[];
  sampleQuestionType: string;
  expertTip: string;
}

export interface UcatFaq {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-ucat-prep',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, Icon],
  templateUrl: './ucat-prep.html',
  styleUrl: './ucat-prep.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UcatPrepComponent {
  private readonly cseService = inject(CseService);
  public readonly selectedSubtestId = signal<string>('vr');
  public readonly openFaqIndex = signal<number | null>(null);
  public readonly callbackModalOpen = signal<boolean>(false);
  public readonly modalMode = signal<'advisor' | 'masterclass'>('advisor');
  public readonly mobileNumber = signal<string>('');
  public readonly callbackSubmitted = signal<boolean>(false);
  public readonly callbackError = signal<string>('');

  public readonly subtests: UcatSubtest[] = [
    {
      id: 'vr',
      code: 'VR',
      title: 'Verbal Reasoning',
      questions: 44,
      durationMinutes: 21,
      timePerQuestion: '~28 seconds',
      scoreRange: '300 – 900',
      overview:
        'Assesses ability to critically read and extract relevant information from complex texts. Questions consist of 11 passages followed by 4 questions each.',
      keySkills: [
        'Speed reading and scanning for keywords',
        'Distinguishing between True, False, and Cannot Tell',
        'Evaluating logical validity without external assumptions',
        'Critical inference in dense academic literature',
      ],
      sampleQuestionType: 'Passage Comprehension & True / False / Cannot Tell',
      expertTip:
        'Never read the entire passage slowly first. Read the question stem first, scan for anchor keywords, then locate the evidence sentence.',
    },
    {
      id: 'dm',
      code: 'DM',
      title: 'Decision Making',
      questions: 29,
      durationMinutes: 31,
      timePerQuestion: '~64 seconds',
      scoreRange: '300 – 900',
      overview:
        'Tests problem-solving, logical deductions, statistical inferences, and evaluating complex arguments using text, charts, and Venn diagrams.',
      keySkills: [
        'Evaluating categorical syllogisms and deductions',
        'Interpreting Euler & Venn diagrams with 3+ overlapping sets',
        'Recognizing logical fallacies and strongest arguments',
        'Basic probability and statistical risk assessment',
      ],
      sampleQuestionType: 'Syllogisms, Logic Puzzles, and Argument Evaluation',
      expertTip:
        'Use the whiteboard for logic puzzles. For syllogisms, translate “some”, “all”, and “none” into precise mathematical set relations.',
    },
    {
      id: 'qr',
      code: 'QR',
      title: 'Quantitative Reasoning',
      questions: 36,
      durationMinutes: 25,
      timePerQuestion: '~41 seconds',
      scoreRange: '300 – 900',
      overview:
        'Evaluates mathematical problem-solving under strict time limits. Questions involve tables, charts, currency conversions, ratios, and percentages.',
      keySkills: [
        'Percentage increase/decrease and compound interest',
        'Unit conversions and rate/time/distance calculations',
        'Rapid data extraction from multi-column tables',
        'Fluency with on-screen calculator and numpad shortcuts',
      ],
      sampleQuestionType: 'Financial Tables, Geometric Geometry, Rates & Percentages',
      expertTip:
        'Do not use the calculator for every calculation. Master mental estimation to eliminate 2–3 options immediately.',
    },
    {
      id: 'ar',
      code: 'AR',
      title: 'Abstract Reasoning',
      questions: 50,
      durationMinutes: 12,
      timePerQuestion: '~14 seconds',
      scoreRange: '300 – 900',
      overview:
        'Tests pattern recognition and shape relationship analysis under severe time pressure. Classify test shapes into Set A, Set B, or Neither.',
      keySkills: [
        'SCANS mnemonic: Shape, Color, Arrangement, Number, Symmetry',
        'Recognizing primary vs secondary conditional rules',
        'Handling rotations, reflections, and clockwise progressions',
        'Fast guessing strategy for tricky sets without wasting time',
      ],
      sampleQuestionType: 'Set A / Set B / Neither Classification & Shape Series',
      expertTip:
        'Give yourself maximum 45 seconds to identify the rule for a set. If stuck, make an educated guess, flag it, and move on immediately.',
    },
    {
      id: 'sjt',
      code: 'SJT',
      title: 'Situational Judgement',
      questions: 69,
      durationMinutes: 26,
      timePerQuestion: '~22 seconds',
      scoreRange: 'Bands 1 – 4',
      overview:
        'Measures behavioral ethics, empathy, professional communication, and adherence to medical professional codes (General Medical Council guidelines).',
      keySkills: [
        'GMC Good Medical Practice core ethical principles',
        'Patient safety and confidentiality hierarchies',
        'Appropriate professional escalation (when to involve seniors)',
        'Distinguishing “Very Appropriate” vs “Appropriate, but not ideal”',
      ],
      sampleQuestionType: 'Medical & Clinical Workplace Scenarios',
      expertTip:
        'Patient safety always overrides peer relationships. If a colleague is impaired or dishonest, immediate confidential reporting is required.',
    },
  ];

  public readonly faqs: UcatFaq[] = [
    {
      question: 'Can Indian and international students take the UCAT in India?',
      answer:
        'Yes. Pearson VUE administers the computer-based UCAT test at authorized test centers in major Indian cities, including New Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Kolkata, Ahmedabad, and Pune. Testing runs between July and September each year.',
    },
    {
      question: 'Which UK and Australian universities require UCAT?',
      answer:
        'Over 35 top UK medical schools (including Oxford, Cambridge, Imperial College London, King’s College London, Edinburgh, Manchester, and Bristol) and prestigious Australian universities (Monash, University of Queensland, Adelaide, UNSW, Western Australia) require the UCAT for undergraduate medicine entry.',
    },
    {
      question: 'What is considered a competitive UCAT score?',
      answer:
        'A total cognitive score above 2850 (averaging 710+ per section) puts you in the top 10th percentile (Decile 9), opening doors to the most competitive medical schools. In Situational Judgement, Band 1 or Band 2 is essential for UK university consideration.',
    },
    {
      question: 'How does UCAT differ from NEET UG?',
      answer:
        'While NEET UG tests rote curriculum knowledge in high school Physics, Chemistry, and Biology, the UCAT tests cognitive aptitude, rapid reasoning, critical text analysis, and medical ethics without any scientific syllabus.',
    },
    {
      question: 'When should I start preparing for the UCAT?',
      answer:
        'Most successful candidates spend 6 to 8 weeks of dedicated daily preparation (approx. 80–120 hours total), focusing heavily on timed micro-mocks, question banks, and learning official keyboard shortcuts.',
    },
  ];

  public selectSubtest(id: string): void {
    this.selectedSubtestId.set(id);
  }

  public get currentSubtest(): UcatSubtest {
    return this.subtests.find((s) => s.id === this.selectedSubtestId()) || this.subtests[0];
  }

  public toggleFaq(index: number): void {
    if (this.openFaqIndex() === index) {
      this.openFaqIndex.set(null);
    } else {
      this.openFaqIndex.set(index);
    }
  }

  public openCallbackModal(mode: 'advisor' | 'masterclass' = 'advisor'): void {
    this.modalMode.set(mode);
    this.callbackModalOpen.set(true);
    this.callbackSubmitted.set(false);
    this.callbackError.set('');
    this.mobileNumber.set('');
  }

  public closeCallbackModal(): void {
    this.callbackModalOpen.set(false);
  }

  public onMobileInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const sanitized = target.value.replace(/\D/g, '').slice(0, 10);
    this.mobileNumber.set(sanitized);
    target.value = sanitized;
    if (this.callbackError() && sanitized.length === 10) {
      this.callbackError.set('');
    }
  }

  public submitCallbackRequest(event: SubmitEvent): void {
    event.preventDefault();
    const cleaned = this.mobileNumber().trim().replace(/\D/g, '');
    if (!cleaned || cleaned.length < 10) {
      this.callbackError.set('Please enter a valid 10-digit mobile number');
      return;
    }

    const mode = this.modalMode();
    const source = mode === 'masterclass' ? 'ucat-prep-masterclass' : 'ucat-prep-advisor';
    const notes = mode === 'masterclass' ? 'UCAT Prep 2026 Masterclass Registration' : 'UCAT Prep Medical Advisor Callback';

    this.cseService.submitExpertLead(cleaned, '+91', source, notes).subscribe({
      next: () => {
        this.callbackError.set('');
        this.callbackSubmitted.set(true);
        this.mobileNumber.set('');
      },
      error: () => {
        this.callbackError.set('');
        this.callbackSubmitted.set(true);
        this.mobileNumber.set('');
      },
    });
  }
}
