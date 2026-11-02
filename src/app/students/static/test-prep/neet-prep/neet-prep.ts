import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Icon } from '../../../../shared/ui/icon/icon';
import { CseService } from '../../../../shared/services/cse.service';

export interface NeetChapter {
  name: string;
  subject: 'biology' | 'chemistry' | 'physics';
  standard: 'Class 11' | 'Class 12';
  questions: number;
  weightagePercent: number;
  isHighYield: boolean;
}

export interface NeetFaq {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-neet-prep',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, Icon],
  templateUrl: './neet-prep.html',
  styleUrl: './neet-prep.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NeetPrepComponent {
  private readonly cseService = inject(CseService);
  public readonly activeSubject = signal<'all' | 'biology' | 'chemistry' | 'physics'>('all');
  public readonly openFaqIndex = signal<number | null>(null);
  public readonly callbackModalOpen = signal<boolean>(false);
  public readonly modalMode = signal<'advisor' | 'masterclass'>('advisor');
  public readonly mobileNumber = signal<string>('');
  public readonly callbackSubmitted = signal<boolean>(false);
  public readonly callbackError = signal<string>('');

  public readonly chapters: NeetChapter[] = [
    // Biology
    { name: 'Human Physiology', subject: 'biology', standard: 'Class 11', questions: 12, weightagePercent: 14, isHighYield: true },
    { name: 'Genetics and Evolution', subject: 'biology', standard: 'Class 12', questions: 11, weightagePercent: 13, isHighYield: true },
    { name: 'Ecology and Environment', subject: 'biology', standard: 'Class 12', questions: 9, weightagePercent: 10, isHighYield: true },
    { name: 'Cell: Structure and Function', subject: 'biology', standard: 'Class 11', questions: 8, weightagePercent: 9, isHighYield: true },
    { name: 'Biotechnology & Applications', subject: 'biology', standard: 'Class 12', questions: 7, weightagePercent: 8, isHighYield: false },
    { name: 'Reproduction in Organisms', subject: 'biology', standard: 'Class 12', questions: 6, weightagePercent: 7, isHighYield: false },
    { name: 'Plant Physiology', subject: 'biology', standard: 'Class 11', questions: 7, weightagePercent: 8, isHighYield: false },
    { name: 'Diversity in Living World', subject: 'biology', standard: 'Class 11', questions: 5, weightagePercent: 6, isHighYield: false },

    // Chemistry
    { name: 'Organic Chemistry: Basic Principles & Reactions', subject: 'chemistry', standard: 'Class 11', questions: 10, weightagePercent: 11, isHighYield: true },
    { name: 'Chemical Bonding & Molecular Structure', subject: 'chemistry', standard: 'Class 11', questions: 5, weightagePercent: 6, isHighYield: true },
    { name: 'Equilibrium (Chemical & Ionic)', subject: 'chemistry', standard: 'Class 11', questions: 4, weightagePercent: 5, isHighYield: true },
    { name: 'Coordination Compounds', subject: 'chemistry', standard: 'Class 12', questions: 4, weightagePercent: 5, isHighYield: true },
    { name: 'Solutions & Colligative Properties', subject: 'chemistry', standard: 'Class 12', questions: 3, weightagePercent: 4, isHighYield: false },
    { name: 'Thermodynamics & Thermochemistry', subject: 'chemistry', standard: 'Class 11', questions: 4, weightagePercent: 5, isHighYield: false },
    { name: 'Electrochemistry', subject: 'chemistry', standard: 'Class 12', questions: 3, weightagePercent: 4, isHighYield: false },
    { name: 'p-Block and d-Block Elements', subject: 'chemistry', standard: 'Class 12', questions: 4, weightagePercent: 5, isHighYield: false },

    // Physics
    { name: 'Mechanics & Laws of Motion', subject: 'physics', standard: 'Class 11', questions: 10, weightagePercent: 11, isHighYield: true },
    { name: 'Modern Physics & Nuclear Physics', subject: 'physics', standard: 'Class 12', questions: 9, weightagePercent: 10, isHighYield: true },
    { name: 'Current Electricity & Heating Effects', subject: 'physics', standard: 'Class 12', questions: 6, weightagePercent: 7, isHighYield: true },
    { name: 'Ray Optics and Optical Instruments', subject: 'physics', standard: 'Class 12', questions: 5, weightagePercent: 6, isHighYield: true },
    { name: 'Semiconductor Electronics & Devices', subject: 'physics', standard: 'Class 12', questions: 4, weightagePercent: 5, isHighYield: false },
    { name: 'Thermodynamics & Kinetic Theory', subject: 'physics', standard: 'Class 11', questions: 4, weightagePercent: 5, isHighYield: false },
    { name: 'Electromagnetic Induction & AC', subject: 'physics', standard: 'Class 12', questions: 4, weightagePercent: 5, isHighYield: false },
    { name: 'Waves and Oscillations', subject: 'physics', standard: 'Class 11', questions: 3, weightagePercent: 4, isHighYield: false },
  ];

  public readonly faqs: NeetFaq[] = [
    {
      question: 'Is qualifying NEET mandatory for studying MBBS abroad?',
      answer:
        'Yes. Per the National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations, Indian students aspiring to study medicine in any overseas university must qualify NEET UG. The qualifying result remains valid for 3 academic years for overseas admissions.',
    },
    {
      question: 'What is the cutoff score required to qualify NEET for MBBS abroad?',
      answer:
        'Students only need to achieve the minimum qualifying percentile benchmark: 50th percentile for General/EWS candidates (typically 135–145 marks out of 720) and 40th percentile for OBC/SC/ST candidates (typically 105–115 marks out of 720). High scores also unlock international merit scholarships.',
    },
    {
      question: 'What is the NEET UG 2026 exam pattern and marking scheme?',
      answer:
        'NEET UG comprises 200 multiple-choice questions across Physics, Chemistry, and Biology (Botany & Zoology), out of which students must attempt 180 questions for 720 total marks. Each correct answer awards +4 marks, while an incorrect response deducts -1 mark (negative marking). Duration is 3 hours 20 minutes.',
    },
    {
      question: 'How do MBBS.net practice tests prepare me for the actual NTA exam?',
      answer:
        'MBBS.net mock test engine simulates the exact NTA exam pattern with timed sections, OMR visual feedback, instant solution keys, and comprehensive percentile analytics. You can take chapter-wise micro-tests or full-length timed simulations.',
    },
    {
      question: 'Can I study MBBS abroad if I have a low NEET score?',
      answer:
        'As long as your score meets or exceeds the official qualifying percentile cutoff, you are 100% eligible for NMC-approved medical universities across the UK, Australia, Europe (Czech Republic, Hungary, Poland, Romania, Cyprus), and Georgia.',
    },
  ];

  public setSubject(subject: 'all' | 'biology' | 'chemistry' | 'physics'): void {
    this.activeSubject.set(subject);
  }

  public get filteredChapters(): NeetChapter[] {
    const s = this.activeSubject();
    if (s === 'all') return this.chapters;
    return this.chapters.filter((c) => c.subject === s);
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
    const source = mode === 'masterclass' ? 'neet-prep-masterclass' : 'neet-prep-advisor';
    const notes = mode === 'masterclass' ? 'NEET Prep 2026 Masterclass Registration' : 'NEET Prep Medical Advisor Callback';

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
