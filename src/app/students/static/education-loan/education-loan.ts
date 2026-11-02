import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../shared/ui/icon/icon';
import {
  BANKING_PARTNERS,
  BankingPartner,
  EDUCATION_LOAN_FAQS,
  LOAN_ADVISORS,
  LOAN_COMPARISON_ITEMS,
  LOAN_PROCESS_STEPS,
  STUDENT_SUCCESS_STORIES,
  LoanAdvisor,
  LoanComparisonItem,
  LoanFaq,
  LoanStep,
  StudentSuccessStory,
} from './education-loan.data';

export type BankCategoryFilter = 'all' | 'psu' | 'private' | 'nbfc' | 'international';

@Component({
  selector: 'app-education-loan',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, Icon],
  templateUrl: './education-loan.html',
  styleUrl: './education-loan.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationLoan {
  // Static Data
  public readonly allBanks: readonly BankingPartner[] = BANKING_PARTNERS;
  public readonly comparisonItems: readonly LoanComparisonItem[] = LOAN_COMPARISON_ITEMS;
  public readonly processSteps: readonly LoanStep[] = LOAN_PROCESS_STEPS;
  public readonly advisors: readonly LoanAdvisor[] = LOAN_ADVISORS;
  public readonly successStories: readonly StudentSuccessStory[] = STUDENT_SUCCESS_STORIES;
  public readonly faqs: readonly LoanFaq[] = EDUCATION_LOAN_FAQS;

  // Category Filtering
  public readonly activeCategory = signal<BankCategoryFilter>('all');
  public readonly filteredBanks = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'all') {
      return this.allBanks;
    }
    return this.allBanks.filter((b) => b.category === cat);
  });

  // EMI Calculator Reactive Signals
  public readonly loanAmount = signal<number>(3000000); // 30 Lakhs
  public readonly interestRate = signal<number>(10.25); // 10.25%
  public readonly tenureYears = signal<number>(10); // 10 years

  // Calculated EMI
  public readonly monthlyEmi = computed<number>(() => {
    const P = this.loanAmount();
    const annualRate = this.interestRate();
    const years = this.tenureYears();

    if (P <= 0 || annualRate <= 0 || years <= 0) return 0;

    const r = annualRate / 12 / 100;
    const n = years * 12;

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  });

  // Total Interest Payable
  public readonly totalInterest = computed<number>(() => {
    const emi = this.monthlyEmi();
    const n = this.tenureYears() * 12;
    const totalPayment = emi * n;
    return Math.max(0, Math.round(totalPayment - this.loanAmount()));
  });

  // Total Payable Amount (Principal + Interest)
  public readonly totalPayable = computed<number>(() => {
    return this.loanAmount() + this.totalInterest();
  });

  // Amortization Visual Percentage
  public readonly principalPercent = computed<number>(() => {
    const total = this.totalPayable();
    if (total <= 0) return 50;
    return Math.round((this.loanAmount() / total) * 100);
  });

  public readonly interestPercent = computed<number>(() => {
    return Math.max(0, 100 - this.principalPercent());
  });

  // FAQ Accordion State
  public readonly openFaqIndex = signal<number | null>(0);

  // Enquiry Modal State
  public readonly isEnquiryModalOpen = signal<boolean>(false);
  public readonly selectedBankForEnquiry = signal<BankingPartner | null>(null);

  // Form State
  public readonly studentName = signal<string>('');
  public readonly mobileNumber = signal<string>('');
  public readonly email = signal<string>('');
  public readonly targetCountry = signal<string>('UK');
  public readonly loanAmountRequested = signal<string>('₹30 Lakhs - ₹50 Lakhs');
  public readonly collateralAvailable = signal<'yes' | 'no' | 'undecided'>('no');
  public readonly enquirySubmitted = signal<boolean>(false);
  public readonly enquiryError = signal<string>('');

  // Target Countries List
  public readonly targetCountries = [
    'United Kingdom',
    'Ireland',
    'Australia',
    'Caribbean',
    'Austria',
    'Bulgaria',
    'Croatia',
    'Cyprus',
    'Czech Republic',
    'Germany',
    'Hungary',
    'Poland',
    'Romania',
    'Georgia',
    'Other Destination',
  ];

  public readonly loanAmountRanges = [
    '₹10 Lakhs - ₹25 Lakhs',
    '₹25 Lakhs - ₹40 Lakhs',
    '₹40 Lakhs - ₹60 Lakhs',
    '₹60 Lakhs - ₹80 Lakhs',
    '₹80 Lakhs - ₹1.5 Crore',
    'Above ₹1.5 Crore',
  ];

  // Category Selector
  public setCategory(cat: BankCategoryFilter): void {
    this.activeCategory.set(cat);
  }

  // FAQ Toggle
  public toggleFaq(index: number): void {
    if (this.openFaqIndex() === index) {
      this.openFaqIndex.set(null);
    } else {
      this.openFaqIndex.set(index);
    }
  }

  // Modal Methods
  public openEnquiryModal(bank?: BankingPartner): void {
    this.selectedBankForEnquiry.set(bank || null);
    this.enquirySubmitted.set(false);
    this.enquiryError.set('');
    this.isEnquiryModalOpen.set(true);
  }

  public closeEnquiryModal(): void {
    this.isEnquiryModalOpen.set(false);
    this.enquiryError.set('');
  }

  public submitEnquiry(event: SubmitEvent): void {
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

  // Currency Formatter
  public formatCurrency(val: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  }

  // Number in Lakhs / Crores string
  public formatIndianCompact(val: number): string {
    if (val >= 10000000) {
      const cr = (val / 10000000).toFixed(2).replace(/\.00$/, '');
      return `₹${cr} Cr`;
    }
    const lk = (val / 100000).toFixed(1).replace(/\.0$/, '');
    return `₹${lk} Lakhs`;
  }

  // Slider change handlers
  public onAmountChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.loanAmount.set(Number(input.value));
  }

  public onRateChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.interestRate.set(Number(input.value));
  }

  public onTenureChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.tenureYears.set(Number(input.value));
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
