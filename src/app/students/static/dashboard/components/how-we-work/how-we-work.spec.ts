import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { HowWeWork, HOW_WE_WORK_STEPS } from './how-we-work';
import { CseService } from '../../../../../shared/services/cse.service';

describe('HowWeWork Component', () => {
  let component: HowWeWork;
  let fixture: ComponentFixture<HowWeWork>;
  let mockCseService: { submitExpertLead: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    mockCseService = {
      submitExpertLead: vi.fn().mockReturnValue(
        of({ status: 'success', message: 'Lead submitted successfully' })
      ),
    };

    await TestBed.configureTestingModule({
      imports: [HowWeWork],
      providers: [{ provide: CseService, useValue: mockCseService }],
    }).compileComponents();

    fixture = TestBed.createComponent(HowWeWork);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the HowWeWork component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the Cinema Video Card with "How we work?" heading', () => {
    const headingEl = fixture.debugElement.query(By.css('.video-main-heading'));
    expect(headingEl).toBeTruthy();
    expect(headingEl.nativeElement.textContent).toContain('How we');
    expect(headingEl.nativeElement.textContent).toContain('work?');
  });

  it('should have 12 steps defined in total', () => {
    expect(HOW_WE_WORK_STEPS.length).toBe(12);
    expect(component.steps.length).toBe(12);
  });

  it('should display the first set of 3 steps by default in carousel mode', () => {
    expect(component.activeSetIndex()).toBe(0);
    expect(component.showAllGrid()).toBe(false);

    const cardEls = fixture.debugElement.queryAll(By.css('.milestone-step-card'));
    expect(cardEls.length).toBe(3);

    const titles = cardEls.map((c) =>
      c.query(By.css('.step-title')).nativeElement.textContent.trim()
    );
    expect(titles).toEqual([
      'Profile Evaluation',
      'Course Selection',
      'University Shortlisting',
    ]);
  });

  it('should advance to the next set on nextSet() and cycle through sets', () => {
    component.nextSet();
    fixture.detectChanges();
    expect(component.activeSetIndex()).toBe(1);

    let cardEls = fixture.debugElement.queryAll(By.css('.milestone-step-card'));
    let titles = cardEls.map((c) =>
      c.query(By.css('.step-title')).nativeElement.textContent.trim()
    );
    expect(titles).toEqual([
      'SOP, LOR Crafting',
      'Application Filing',
      'Admission Interview',
    ]);

    // Go to set 2
    component.nextSet();
    fixture.detectChanges();
    expect(component.activeSetIndex()).toBe(2);

    // Go to set 3
    component.nextSet();
    fixture.detectChanges();
    expect(component.activeSetIndex()).toBe(3);

    cardEls = fixture.debugElement.queryAll(By.css('.milestone-step-card'));
    titles = cardEls.map((c) =>
      c.query(By.css('.step-title')).nativeElement.textContent.trim()
    );
    expect(titles).toEqual([
      'Visa Guidance',
      'Visa Interview',
      'Travel & Accommodation',
    ]);

    // Cycling past last set wraps back to set 0
    component.nextSet();
    fixture.detectChanges();
    expect(component.activeSetIndex()).toBe(0);
  });

  it('should go to previous set on prevSet() and wrap backwards', () => {
    expect(component.activeSetIndex()).toBe(0);
    component.prevSet();
    fixture.detectChanges();
    expect(component.activeSetIndex()).toBe(3);

    component.prevSet();
    fixture.detectChanges();
    expect(component.activeSetIndex()).toBe(2);
  });

  it('should jump to a specific set via goToSet()', () => {
    component.goToSet(2);
    fixture.detectChanges();
    expect(component.activeSetIndex()).toBe(2);

    const cardEls = fixture.debugElement.queryAll(By.css('.milestone-step-card'));
    const titles = cardEls.map((c) =>
      c.query(By.css('.step-title')).nativeElement.textContent.trim()
    );
    expect(titles).toEqual([
      'Application Follow up',
      'Scholarship Guidance',
      'Education Loan',
    ]);
  });

  it('should toggle between carousel mode and all 12 steps view on toggleShowAll()', () => {
    expect(component.showAllGrid()).toBe(false);

    // Toggle to show all 12
    component.toggleShowAll();
    fixture.detectChanges();
    expect(component.showAllGrid()).toBe(true);

    const allCards = fixture.debugElement.queryAll(By.css('.milestone-step-card'));
    expect(allCards.length).toBe(12);

    // Toggle back to carousel
    component.toggleShowAll();
    fixture.detectChanges();
    expect(component.showAllGrid()).toBe(false);

    const carouselCards = fixture.debugElement.queryAll(By.css('.milestone-step-card'));
    expect(carouselCards.length).toBe(3);
  });

  it('should open the reference pop-up modal when clicking Talk to expert on a card', () => {
    expect(component.isModalOpen()).toBe(false);

    const firstCardCta = fixture.debugElement.query(
      By.css('.milestone-step-card .talk-expert-cta-btn')
    );
    expect(firstCardCta).toBeTruthy();

    firstCardCta.nativeElement.click();
    fixture.detectChanges();

    expect(component.isModalOpen()).toBe(true);

    // Verify exact reference modal elements
    const modalEl = fixture.debugElement.query(By.css('.masterclass-modal-card'));
    expect(modalEl).toBeTruthy();
    expect(modalEl.nativeElement.textContent).toContain('Save');
    expect(modalEl.nativeElement.textContent).toContain('big on your');
    expect(modalEl.nativeElement.textContent).toContain('application');
    expect(modalEl.nativeElement.textContent).toContain('fees!');
    expect(modalEl.nativeElement.textContent).toContain('We are just a call away from making your');
    expect(modalEl.nativeElement.textContent).toContain('+91 78100 28959');

    // Verify there is NO extraneous stage badge inside the modal
    const extraBadge = fixture.debugElement.query(By.css('.selected-step-pill'));
    expect(extraBadge).toBeNull();
  });

  it('should close the modal when clicking the close button', () => {
    component.openModal();
    fixture.detectChanges();
    expect(component.isModalOpen()).toBe(true);

    const closeBtn = fixture.debugElement.query(By.css('.modal-close-btn'));
    expect(closeBtn).toBeTruthy();
    closeBtn.nativeElement.click();
    fixture.detectChanges();

    expect(component.isModalOpen()).toBe(false);
  });

  it('should validate 10-digit mobile number before submitting callback request', () => {
    component.openModal();
    fixture.detectChanges();

    // Empty submission
    component.mobileNumber.set('');
    component.onSubmitLead();
    fixture.detectChanges();

    expect(component.errorMessage()).toContain('Please enter a valid 10-digit mobile number');
    expect(mockCseService.submitExpertLead).not.toHaveBeenCalled();

    // Under 10 digits
    component.mobileNumber.set('987654');
    component.onSubmitLead();
    fixture.detectChanges();

    expect(component.errorMessage()).toContain('Please enter a valid 10-digit mobile number');
    expect(mockCseService.submitExpertLead).not.toHaveBeenCalled();
  });

  it('should submit lead via CseService with source "how we work" and display success state', () => {
    component.openModal();
    fixture.detectChanges();

    component.onMobileInput('9876543210');
    expect(component.mobileNumber()).toBe('9876543210');

    component.onSubmitLead();
    fixture.detectChanges();

    expect(mockCseService.submitExpertLead).toHaveBeenCalledWith(
      '9876543210',
      '+91',
      'how we work',
      expect.stringContaining('How We Work Guided Consultation Roadmap')
    );

    expect(component.isSubmitted()).toBe(true);
    expect(component.isToastVisible()).toBe(true);

    // Success card appears in place of the input form
    const successCard = fixture.debugElement.query(By.css('.callback-success-card'));
    expect(successCard).toBeTruthy();
    expect(successCard.nativeElement.textContent).toContain('Callback Requested!');
  });
});
