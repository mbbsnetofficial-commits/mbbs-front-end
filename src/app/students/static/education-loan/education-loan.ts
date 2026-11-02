import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  GOSTUDY_BANK_CARDS,
  GOSTUDY_CONSULTANTS,
  GOSTUDY_FAQS,
  GOSTUDY_STORIES,
  GoStudyBankCard,
  GoStudyConsultant,
  GoStudyFaq,
  GoStudyStory,
  MEDIA_LOGOS,
  UNIVERSITY_LOGOS_ROW1,
  UNIVERSITY_LOGOS_ROW2,
  UNIVERSITY_LOGOS_ROW3,
  UNIVERSITY_LOGOS_ROW4,
} from './education-loan.data';

@Component({
  selector: 'app-education-loan',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './education-loan.html',
  styleUrl: './education-loan.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationLoan {
  @ViewChild('videoPlayer') public videoPlayer?: ElementRef<HTMLVideoElement>;
  @ViewChild('slideContainer') public slideContainer?: ElementRef<HTMLDivElement>;

  // Data Collections
  public readonly bankCards: readonly GoStudyBankCard[] = GOSTUDY_BANK_CARDS;
  public readonly consultantsList: readonly GoStudyConsultant[] = GOSTUDY_CONSULTANTS;
  public readonly storiesList: readonly GoStudyStory[] = GOSTUDY_STORIES;
  public readonly faqsList: readonly GoStudyFaq[] = GOSTUDY_FAQS;
  public readonly mediaLogos = MEDIA_LOGOS;
  public readonly uniRow1 = UNIVERSITY_LOGOS_ROW1;
  public readonly uniRow2 = UNIVERSITY_LOGOS_ROW2;
  public readonly uniRow3 = UNIVERSITY_LOGOS_ROW3;
  public readonly uniRow4 = UNIVERSITY_LOGOS_ROW4;

  // Selected Bank Highlight Card
  public readonly selectedBankId = signal<string>('avanse_card');
  public readonly activeBank = computed<GoStudyBankCard>(() => {
    const found = this.bankCards.find((b) => b.id === this.selectedBankId());
    return found || this.bankCards[0];
  });

  // Comparison Card Width Adjust (left vs right)
  public readonly activeComparisonSide = signal<'left' | 'right'>('left');

  // Success Stories Selector
  public readonly selectedStoryId = signal<string>('student_1');
  public readonly activeStory = computed<GoStudyStory>(() => {
    const found = this.storiesList.find((s) => s.id === this.selectedStoryId());
    return found || this.storiesList[0];
  });

  // Video State
  public readonly isVideoPlaying = signal<boolean>(false);

  // FAQ Accordion State
  public readonly openFaqIndex = signal<number | null>(0);

  // Modal State
  public readonly isEnquiryModalOpen = signal<boolean>(false);
  public readonly selectedBankForEnquiry = signal<GoStudyBankCard | null>(null);

  // Form State
  public readonly studentName = signal<string>('');
  public readonly mobileNumber = signal<string>('');
  public readonly enquirySubmitted = signal<boolean>(false);
  public readonly enquiryError = signal<string>('');

  // Switch Bank in Country Highlights
  public selectBank(bankId: string): void {
    this.selectedBankId.set(bankId);
  }

  // Slide Bank Pills Carousel
  public slideNext(): void {
    const el = this.slideContainer?.nativeElement;
    if (el) {
      if (typeof el.scrollBy === 'function') {
        el.scrollBy({ left: 350, behavior: 'smooth' });
      } else {
        el.scrollLeft += 350;
      }
    }
  }

  public slidePrev(): void {
    const el = this.slideContainer?.nativeElement;
    if (el) {
      if (typeof el.scrollBy === 'function') {
        el.scrollBy({ left: -350, behavior: 'smooth' });
      } else {
        el.scrollLeft -= 350;
      }
    }
  }

  // Comparison Interactive Toggle
  public setComparisonSide(side: 'left' | 'right'): void {
    this.activeComparisonSide.set(side);
  }

  // Success Stories Selector
  public selectStory(storyId: string): void {
    this.selectedStoryId.set(storyId);
  }

  // Video Toggle Play/Pause
  public toggleVideo(): void {
    const video = this.videoPlayer?.nativeElement;
    const currentlyPlaying = this.isVideoPlaying();

    if (currentlyPlaying) {
      if (video) {
        try {
          video.pause();
        } catch {
          // Ignore
        }
      }
      this.isVideoPlaying.set(false);
    } else {
      if (video) {
        try {
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        } catch {
          // Ignore environment-specific play restrictions
        }
      }
      this.isVideoPlaying.set(true);
    }
  }

  // FAQ Toggle
  public toggleFaq(index: number): void {
    if (this.openFaqIndex() === index) {
      this.openFaqIndex.set(null);
    } else {
      this.openFaqIndex.set(index);
    }
  }

  // Modal Open/Close
  public openEnquiryModal(bank?: GoStudyBankCard): void {
    this.selectedBankForEnquiry.set(bank || null);
    this.enquirySubmitted.set(false);
    this.enquiryError.set('');
    this.isEnquiryModalOpen.set(true);
  }

  public closeEnquiryModal(): void {
    this.isEnquiryModalOpen.set(false);
    this.enquiryError.set('');
  }

  // Form Submit
  public submitEnquiry(event: Event): void {
    event.preventDefault();
    const name = this.studentName().trim();
    const phone = this.mobileNumber().trim().replace(/\D/g, '');

    if (!name || name.length < 2) {
      this.enquiryError.set('Please enter your full name');
      return;
    }

    if (!phone || phone.length < 10) {
      this.enquiryError.set('Please enter a valid 10-digit mobile number');
      return;
    }

    this.enquiryError.set('');
    this.enquirySubmitted.set(true);
  }

  // Scroll smoothly to section
  public scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  @HostListener('document:keydown.escape')
  public handleEscape(): void {
    if (this.isEnquiryModalOpen()) {
      this.closeEnquiryModal();
    }
  }
}
