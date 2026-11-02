import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { EducationLoan } from './education-loan';
import { BANKING_PARTNERS, EDUCATION_LOAN_FAQS } from './education-loan.data';

describe('EducationLoan Component', () => {
  let component: EducationLoan;
  let fixture: ComponentFixture<EducationLoan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationLoan],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EducationLoan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the EducationLoan component', () => {
    expect(component).toBeTruthy();
  });

  describe('Hero Section', () => {
    it('should render the hero title and key value proposition', () => {
      const heroTitle = fixture.debugElement.query(By.css('.hero-title'));
      expect(heroTitle).toBeTruthy();
      expect(heroTitle.nativeElement.textContent).toContain('Finance won’t hold back your dreams anymore!');

      const heroBadge = fixture.debugElement.query(By.css('.hero-badge'));
      expect(heroBadge.nativeElement.textContent).toContain('100% Free Guidance');
    });

    it('should render trust metrics pills', () => {
      const trustPills = fixture.debugElement.queryAll(By.css('.trust-metric-pill'));
      expect(trustPills.length).toBeGreaterThanOrEqual(4);
      expect(trustPills[0].nativeElement.textContent).toContain('4.9 / 5');
      expect(trustPills[1].nativeElement.textContent).toContain('10,000+');
    });
  });

  describe('Banking Partners & Filtering', () => {
    it('should render all 12 banking partners by default', () => {
      expect(component.allBanks.length).toBe(12);
      expect(component.filteredBanks().length).toBe(12);

      const bankCards = fixture.debugElement.queryAll(By.css('.bank-card'));
      expect(bankCards.length).toBe(12);
    });

    it('should filter banking partners when category is changed', () => {
      // Filter by PSU (SBI & Bank of Baroda)
      component.setCategory('psu');
      fixture.detectChanges();

      expect(component.filteredBanks().length).toBe(2);
      expect(component.filteredBanks().every((b) => b.category === 'psu')).toBe(true);

      const psuCards = fixture.debugElement.queryAll(By.css('.bank-card'));
      expect(psuCards.length).toBe(2);

      // Filter by NBFC (Credila, Avanse, Auxilo, InCred, Tata Capital)
      component.setCategory('nbfc');
      fixture.detectChanges();
      expect(component.filteredBanks().length).toBe(5);

      // Filter by International / No Co-signer (Prodigy, MPOWER)
      component.setCategory('international');
      fixture.detectChanges();
      expect(component.filteredBanks().length).toBe(2);

      // Reset to all
      component.setCategory('all');
      fixture.detectChanges();
      expect(component.filteredBanks().length).toBe(12);
    });
  });

  describe('EMI & Amortization Calculator', () => {
    it('should calculate monthly EMI and totals correctly for default values', () => {
      // Default: P=30,00,000, rate=10.25%, tenure=10 yrs (120 months)
      expect(component.loanAmount()).toBe(3000000);
      expect(component.interestRate()).toBe(10.25);
      expect(component.tenureYears()).toBe(10);

      const emi = component.monthlyEmi();
      expect(emi).toBeGreaterThan(0);
      // For 30L at 10.25% for 10 years, EMI is approximately ₹40,049
      expect(emi).toBeCloseTo(40049, -2);

      const totalInterest = component.totalInterest();
      expect(totalInterest).toBeGreaterThan(0);
      expect(component.totalPayable()).toBe(component.loanAmount() + totalInterest);

      const emiDisplay = fixture.debugElement.query(By.css('.emi-value'));
      expect(emiDisplay).toBeTruthy();
      expect(emiDisplay.nativeElement.textContent.trim()).toBe(component.formatCurrency(emi).replace('₹', '').trim());
    });

    it('should dynamically update EMI when loan parameters change', () => {
      // Change to 50 Lakhs at 8.85% for 15 years (180 months)
      component.loanAmount.set(5000000);
      component.interestRate.set(8.85);
      component.tenureYears.set(15);
      fixture.detectChanges();

      const emi = component.monthlyEmi();
      // For 50L at 8.85% for 15 years, EMI is approximately ₹50,296
      expect(emi).toBeCloseTo(50296, -2);
      expect(component.principalPercent() + component.interestPercent()).toBe(100);
    });
  });

  describe('Comparison Table & 4-Step Process', () => {
    it('should render the comparison table with all key parameters', () => {
      const rows = fixture.debugElement.queryAll(By.css('.comparison-table tbody tr'));
      expect(rows.length).toBe(component.comparisonItems.length);
      expect(rows[0].nativeElement.textContent).toContain('100% FREE');
    });

    it('should render 4 steps of the loan process', () => {
      const stepCards = fixture.debugElement.queryAll(By.css('.step-card'));
      expect(stepCards.length).toBe(4);
      expect(stepCards[0].nativeElement.textContent).toContain('Profile Assessment');
    });
  });

  describe('Advisors & Testimonials', () => {
    it('should render 3 dedicated loan specialists with WhatsApp contact options', () => {
      const advisorCards = fixture.debugElement.queryAll(By.css('.advisor-card'));
      expect(advisorCards.length).toBe(3);

      const waBtns = fixture.debugElement.queryAll(By.css('.whatsapp-advisor-btn'));
      expect(waBtns.length).toBe(3);
      expect(waBtns[0].nativeElement.getAttribute('href')).toContain('wa.me');
    });

    it('should render student success stories with sanctioned amounts', () => {
      const storyCards = fixture.debugElement.queryAll(By.css('.story-card'));
      expect(storyCards.length).toBe(6);
      expect(storyCards[0].nativeElement.textContent).toContain('₹32,50,000');
    });
  });

  describe('FAQ Accordion', () => {
    it('should render all FAQs and toggle open state', () => {
      expect(component.faqs.length).toBe(EDUCATION_LOAN_FAQS.length);

      // Default index 0 is open
      expect(component.openFaqIndex()).toBe(0);

      // Click second FAQ to open it
      component.toggleFaq(1);
      fixture.detectChanges();
      expect(component.openFaqIndex()).toBe(1);

      // Click second FAQ again to collapse
      component.toggleFaq(1);
      fixture.detectChanges();
      expect(component.openFaqIndex()).toBeNull();
    });
  });

  describe('Enquiry Modal & Form Validation', () => {
    it('should not render modal by default', () => {
      expect(component.isEnquiryModalOpen()).toBe(false);
      const modal = fixture.debugElement.query(By.css('.loan-modal-backdrop'));
      expect(modal).toBeFalsy();
    });

    it('should open modal when openEnquiryModal is called', () => {
      component.openEnquiryModal();
      fixture.detectChanges();

      expect(component.isEnquiryModalOpen()).toBe(true);
      const modal = fixture.debugElement.query(By.css('.loan-modal-backdrop'));
      expect(modal).toBeTruthy();
    });

    it('should close modal on close button or Escape key', () => {
      component.openEnquiryModal();
      fixture.detectChanges();

      component.handleEscape();
      fixture.detectChanges();

      expect(component.isEnquiryModalOpen()).toBe(false);
    });

    it('should validate form and show error for empty name or invalid mobile', () => {
      component.openEnquiryModal();
      fixture.detectChanges();

      const fakeEvent = new SubmitEvent('submit');
      component.studentName.set('');
      component.mobileNumber.set('');
      component.submitEnquiry(fakeEvent);
      fixture.detectChanges();

      expect(component.enquirySubmitted()).toBe(false);
      expect(component.enquiryError()).toBe('Please enter your full name');

      component.studentName.set('Rahul Sharma');
      component.mobileNumber.set('123'); // short
      component.submitEnquiry(fakeEvent);
      fixture.detectChanges();

      expect(component.enquirySubmitted()).toBe(false);
      expect(component.enquiryError()).toBe('Please enter a valid 10-digit mobile number');
    });

    it('should show confirmation screen on valid submission', () => {
      component.openEnquiryModal();
      fixture.detectChanges();

      const fakeEvent = new SubmitEvent('submit');
      component.studentName.set('Rahul Sharma');
      component.mobileNumber.set('9876543210');
      component.submitEnquiry(fakeEvent);
      fixture.detectChanges();

      expect(component.enquirySubmitted()).toBe(true);
      expect(component.enquiryError()).toBe('');

      const successTitle = fixture.debugElement.query(By.css('.success-title'));
      expect(successTitle).toBeTruthy();
      expect(successTitle.nativeElement.textContent).toContain('Application Submitted Successfully!');
    });
  });
});
