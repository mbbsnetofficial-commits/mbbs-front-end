import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { EducationLoan } from './education-loan';
import { GOSTUDY_BANK_CARDS, GOSTUDY_FAQS, LOAN_PROCESS_STEPS } from './education-loan.data';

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

  describe('Hero Section (.loan-banner)', () => {
    it('should render the exact GoStudy hero title and loan tag', () => {
      const heroTag = fixture.debugElement.query(By.css('.loan-tittle'));
      expect(heroTag).toBeTruthy();
      expect(heroTag.nativeElement.textContent.trim()).toBe('EDUCATIONAL LOAN');

      const heroTitle = fixture.debugElement.query(By.css('.article-heading-one'));
      expect(heroTitle).toBeTruthy();
      expect(heroTitle.nativeElement.textContent).toContain('Finance won’t hold back your dreams anymore!');
    });

    it('should render Google reviews badge and floating spheres', () => {
      const reviewBadge = fixture.debugElement.query(By.css('.testprep-google-review'));
      expect(reviewBadge).toBeTruthy();
      expect(reviewBadge.nativeElement.textContent).toContain('4.9/5');
      expect(reviewBadge.nativeElement.textContent).toContain('Google reviews');

      const spheres = fixture.debugElement.queryAll(By.css('.sphere-img'));
      expect(spheres.length).toBe(3);
    });

    it('should trigger modal on "Enquire now" button click', () => {
      const enquireBtn = fixture.debugElement.query(By.css('.test-prep-enroll-btn'));
      expect(enquireBtn).toBeTruthy();
      enquireBtn.nativeElement.click();
      fixture.detectChanges();

      expect(component.isEnquiryModalOpen()).toBe(true);
    });
  });

  describe('Media Partners Ticker', () => {
    it('should render media logos marquee with Times Now, CNBC, etc.', () => {
      const mediaTrack = fixture.debugElement.query(By.css('.media-track'));
      expect(mediaTrack).toBeTruthy();

      const mediaLogos = fixture.debugElement.queryAll(By.css('.media-logo'));
      expect(mediaLogos.length).toBeGreaterThanOrEqual(component.mediaLogos.length);
    });
  });

  describe('Bank Highlights Cards & Bottom Pill Carousel', () => {
    it('should initialize with Avanse as default selected bank', () => {
      expect(component.selectedBankId()).toBe('avanse_card');
      expect(component.activeBank().name).toBe('Avanse');

      const activeCard = fixture.debugElement.query(By.css('.country-card:not(.hide)'));
      expect(activeCard).toBeTruthy();
      expect(activeCard.nativeElement.textContent).toContain('Avanse');
    });

    it('should switch selected bank when a bank pill is clicked', () => {
      component.selectBank('hdfc_card');
      fixture.detectChanges();

      expect(component.selectedBankId()).toBe('hdfc_card');
      expect(component.activeBank().name).toBe('Credila');

      const activeCard = fixture.debugElement.query(By.css('.country-card:not(.hide)'));
      expect(activeCard).toBeTruthy();
      expect(activeCard.nativeElement.textContent).toContain('Credila');
    });

    it('should support slidePrev and slideNext on carousel with pagination tracking', () => {
      expect(component.slideIndex()).toBe(0);
      expect(component.canSlidePrev()).toBe(false);
      expect(component.canSlideNext()).toBe(true);

      component.slideNext();
      expect(component.slideIndex()).toBe(1);
      expect(component.canSlidePrev()).toBe(true);
      expect(component.canSlideNext()).toBe(true);

      component.slideNext();
      expect(component.slideIndex()).toBe(2);
      expect(component.canSlidePrev()).toBe(true);
      expect(component.canSlideNext()).toBe(false);

      component.slidePrev();
      expect(component.slideIndex()).toBe(1);

      component.slidePrev();
      expect(component.slideIndex()).toBe(0);
    });
  });

  describe('Interactive Education Loan EMI Calculator (MBBS.net Section)', () => {
    it('should initialize with default loan parameters and valid calculations', () => {
      expect(component.loanAmount()).toBe(3000000);
      expect(component.interestRate()).toBe(10.25);
      expect(component.tenureYears()).toBe(10);

      expect(component.monthlyEmi()).toBeGreaterThan(0);
      expect(component.totalInterest()).toBeGreaterThan(0);
      expect(component.totalPayable()).toBe(component.loanAmount() + component.totalInterest());
      expect(component.principalPercent() + component.interestPercent()).toBe(100);
    });

    it('should update loan amount when setLoanPreset is called', () => {
      component.setLoanPreset(5000000);
      fixture.detectChanges();

      expect(component.loanAmount()).toBe(5000000);
      expect(component.totalPayable()).toBeGreaterThan(5000000);
    });

    it('should handle slider input changes correctly', () => {
      const mockAmountEvent = { target: { value: '4000000' } } as unknown as Event;
      component.onAmountChange(mockAmountEvent);
      expect(component.loanAmount()).toBe(4000000);

      const mockRateEvent = { target: { value: '11.5' } } as unknown as Event;
      component.onRateChange(mockRateEvent);
      expect(component.interestRate()).toBe(11.5);

      const mockTenureEvent = { target: { value: '7' } } as unknown as Event;
      component.onTenureChange(mockTenureEvent);
      expect(component.tenureYears()).toBe(7);
    });

    it('should format currency correctly into INR format', () => {
      const formatted = component.formatCurrency(500000);
      expect(formatted).toContain('₹');
      expect(formatted).toContain('5,00,000');
    });

    it('should render calculator sliders, breakdown bar, and apply button', () => {
      const calcSection = fixture.debugElement.query(By.css('.calculator-section'));
      expect(calcSection).toBeTruthy();

      const sliders = fixture.debugElement.queryAll(By.css('.calc-slider'));
      expect(sliders.length).toBe(3);

      const applyBtn = fixture.debugElement.query(By.css('.apply-calc-btn'));
      expect(applyBtn).toBeTruthy();

      applyBtn.nativeElement.click();
      fixture.detectChanges();
      expect(component.isEnquiryModalOpen()).toBe(true);
    });
  });

  describe('Why MBBS.net Comparison Section', () => {
    it('should default active side to left (MBBS.net)', () => {
      expect(component.activeComparisonSide()).toBe('left');

      const leftContainer = fixture.debugElement.query(By.css('#comparison_left'));
      expect(leftContainer.nativeElement.classList).toContain('active');
    });

    it('should toggle active side to right (Others) when requested', () => {
      component.setComparisonSide('right');
      fixture.detectChanges();

      expect(component.activeComparisonSide()).toBe('right');
      const rightContainer = fixture.debugElement.query(By.css('#comparison_right'));
      expect(rightContainer.nativeElement.classList).toContain('active');
    });

    it('should render 8 comparison points on both sides', () => {
      const truePoints = fixture.debugElement.queryAll(By.css('.gostudy-comparison-true li'));
      expect(truePoints.length).toBe(8);

      const otherPoints = fixture.debugElement.queryAll(By.css('.gostudy-comparison-other li'));
      expect(otherPoints.length).toBe(8);
    });
  });

  describe('Simple 4-Step Loan Application Journey & Video Section', () => {
    it('should render all 4 steps from LOAN_PROCESS_STEPS', () => {
      const stepCards = fixture.debugElement.queryAll(By.css('.step-card'));
      expect(stepCards.length).toBe(LOAN_PROCESS_STEPS.length);
      expect(stepCards.length).toBe(4);

      const firstStepTitle = fixture.debugElement.query(By.css('.step-title'));
      expect(firstStepTitle.nativeElement.textContent).toContain('Profile Assessment');
    });

    it('should render "How it works?" video heading and play button', () => {
      const videoHeading = fixture.debugElement.query(By.css('.steps-video-h3'));
      expect(videoHeading).toBeTruthy();
      expect(videoHeading.nativeElement.textContent).toContain('How it works?');

      const playBtn = fixture.debugElement.query(By.css('#play-button'));
      expect(playBtn).toBeTruthy();
    });

    it('should toggle video playback state on toggleVideo()', () => {
      expect(component.isVideoPlaying()).toBe(false);
      component.toggleVideo();
      expect(component.isVideoPlaying()).toBe(true);
      component.toggleVideo();
      expect(component.isVideoPlaying()).toBe(false);
    });
  });

  describe('University Partners & Consultants', () => {
    it('should render 4 rows of university partners marquee', () => {
      const scrollers = fixture.debugElement.queryAll(By.css('.icons-scroller'));
      expect(scrollers.length).toBe(4);
    });

    it('should render 5 consultants with "Chat with me" buttons', () => {
      const cards = fixture.debugElement.queryAll(By.css('.gs-consultants-cards-child'));
      expect(cards.length).toBe(5);

      const firstCardName = fixture.debugElement.query(By.css('.gs-consultant-name-info'));
      expect(firstCardName.nativeElement.textContent).toBe('Ajith');
    });
  });

  describe('FAQ Accordion', () => {
    it('should render all 5 GoStudy FAQs and toggle open state', () => {
      const qandas = fixture.debugElement.queryAll(By.css('.gs-qanda'));
      expect(qandas.length).toBe(GOSTUDY_FAQS.length);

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

  describe('Enquiry Callback Modal & Form Submission', () => {
    it('should be closed by default and open when triggered', () => {
      expect(component.isEnquiryModalOpen()).toBe(false);

      component.openEnquiryModal();
      fixture.detectChanges();

      expect(component.isEnquiryModalOpen()).toBe(true);
      const modal = fixture.debugElement.query(By.css('.trigger-popup-container.show-modal'));
      expect(modal).toBeTruthy();
    });

    it('should close modal on Escape key press or close button', () => {
      component.openEnquiryModal();
      fixture.detectChanges();

      component.handleEscape();
      fixture.detectChanges();

      expect(component.isEnquiryModalOpen()).toBe(false);
    });

    it('should validate full name and phone number on submit', () => {
      component.openEnquiryModal();
      fixture.detectChanges();

      const fakeEvent = new Event('submit');
      component.studentName.set('');
      component.mobileNumber.set('');
      component.submitEnquiry(fakeEvent);
      fixture.detectChanges();

      expect(component.enquirySubmitted()).toBe(false);
      expect(component.enquiryError()).toBe('Please enter your full name');

      component.studentName.set('Ajay Suresh');
      component.mobileNumber.set('12345'); // invalid length
      component.submitEnquiry(fakeEvent);
      fixture.detectChanges();

      expect(component.enquirySubmitted()).toBe(false);
      expect(component.enquiryError()).toBe('Please enter a valid 10-digit mobile number');

      component.mobileNumber.set('9876543210');
      component.submitEnquiry(fakeEvent);
      fixture.detectChanges();

      expect(component.enquirySubmitted()).toBe(true);
      expect(component.enquiryError()).toBe('');
    });
  });
});
