import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { vi } from 'vitest';
import { HowWeWork, HOW_WE_WORK_STEPS } from './how-we-work';

describe('HowWeWork Component', () => {
  let component: HowWeWork;
  let fixture: ComponentFixture<HowWeWork>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowWeWork],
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

  it('should trigger onTalkToExpert when Talk to expert CTA is clicked', () => {
    const talkSpy = vi.spyOn(component, 'onTalkToExpert');

    const firstCardCta = fixture.debugElement.query(
      By.css('.milestone-step-card .talk-expert-cta-btn')
    );
    expect(firstCardCta).toBeTruthy();

    firstCardCta.nativeElement.click();
    fixture.detectChanges();

    expect(talkSpy).toHaveBeenCalledWith(component.steps[0]);
  });

  it('should NOT render any pop-up modal dialog in the DOM', () => {
    // Verify no modal backdrop or modal dialog element exists
    const modalBackdrop = fixture.debugElement.query(By.css('.expert-modal-backdrop'));
    const modalDialog = fixture.debugElement.query(By.css('.masterclass-modal-card'));

    expect(modalBackdrop).toBeNull();
    expect(modalDialog).toBeNull();

    // Even after clicking Talk to expert
    const firstCardCta = fixture.debugElement.query(
      By.css('.milestone-step-card .talk-expert-cta-btn')
    );
    firstCardCta.nativeElement.click();
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('.expert-modal-backdrop'))).toBeNull();
    expect(fixture.debugElement.query(By.css('.masterclass-modal-card'))).toBeNull();
  });

  it('should NOT open any modal when clicking video player frame', () => {
    const videoFrame = fixture.debugElement.query(By.css('.video-player-frame'));
    expect(videoFrame).toBeTruthy();

    videoFrame.nativeElement.click();
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('.expert-modal-backdrop'))).toBeNull();
    expect(fixture.debugElement.query(By.css('.masterclass-modal-card'))).toBeNull();
  });
});
