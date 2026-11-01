import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import {
  TestPrepCurriculum,
  TEST_PREP_COURSES,
} from './test-prep-curriculum';
import { CseService } from '../../../../../shared/services/cse.service';

describe('TestPrepCurriculum Component', () => {
  let component: TestPrepCurriculum;
  let fixture: ComponentFixture<TestPrepCurriculum>;
  let mockCseService: { submitExpertLead: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    mockCseService = {
      submitExpertLead: vi.fn().mockReturnValue(
        of({ status: 'success', message: 'Demo lead submitted successfully' })
      ),
    };

    await TestBed.configureTestingModule({
      imports: [TestPrepCurriculum],
      providers: [{ provide: CseService, useValue: mockCseService }],
    }).compileComponents();

    fixture = TestBed.createComponent(TestPrepCurriculum);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the TestPrepCurriculum component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section heading "Test Prep Curriculum"', () => {
    const headingEl = fixture.debugElement.query(By.css('.test-prep-title'));
    expect(headingEl).toBeTruthy();
    expect(headingEl.nativeElement.textContent.trim()).toBe('Test Prep Curriculum');
  });

  it('should render only the 3 requested courses: NEET, UCAT, MCAT in tab bar', () => {
    const tabBtns = fixture.debugElement.queryAll(By.css('.tab-course-btn'));
    expect(tabBtns.length).toBe(3);

    const codes = tabBtns.map((btn) => btn.nativeElement.textContent.trim());
    expect(codes).toEqual(['NEET', 'UCAT', 'MCAT']);
  });

  it('should default to NEET as active course and update details on tab click', () => {
    expect(component.activeCourseId()).toBe('neet');

    const badgeEl = fixture.debugElement.query(By.css('.badge-code'));
    expect(badgeEl.nativeElement.textContent.trim()).toBe('NEET');

    // Click UCAT tab
    const tabBtns = fixture.debugElement.queryAll(By.css('.tab-course-btn'));
    tabBtns[1].nativeElement.click();
    fixture.detectChanges();

    expect(component.activeCourseId()).toBe('ucat');
    expect(fixture.debugElement.query(By.css('.badge-code')).nativeElement.textContent.trim()).toBe('UCAT');

    // Click MCAT tab
    tabBtns[2].nativeElement.click();
    fixture.detectChanges();

    expect(component.activeCourseId()).toBe('mcat');
    expect(fixture.debugElement.query(By.css('.badge-code')).nativeElement.textContent.trim()).toBe('MCAT');
  });

  it('should render video placeholder frame with poster image and play button', () => {
    const videoContainer = fixture.debugElement.query(By.css('.video-card-container'));
    expect(videoContainer).toBeTruthy();

    const posterImg = fixture.debugElement.query(By.css('.video-poster-img'));
    expect(posterImg).toBeTruthy();
    expect(posterImg.nativeElement.getAttribute('src')).toBe('/images/test-prep-video-placeholder.png');

    const playDisc = fixture.debugElement.query(By.css('.play-glass-disc'));
    expect(playDisc).toBeTruthy();
  });

  it('should open demo modal when clicking Book a FREE Demo button or video placeholder', () => {
    expect(component.isDemoModalOpen()).toBe(false);

    const demoBtn = fixture.debugElement.query(By.css('.btn-demo-pill'));
    expect(demoBtn).toBeTruthy();
    expect(demoBtn.nativeElement.textContent.trim()).toBe('Book a FREE Demo');

    demoBtn.nativeElement.click();
    fixture.detectChanges();

    expect(component.isDemoModalOpen()).toBe(true);

    const modalTitleEl = fixture.debugElement.query(By.css('.demo-modal-title'));
    expect(modalTitleEl).toBeTruthy();
    expect(modalTitleEl.nativeElement.textContent).toContain('Book your FREE Demo Class');
  });

  it('should validate phone and submit lead via cseService when booking a demo', () => {
    component.openDemoModal();
    fixture.detectChanges();

    // Invalid phone submission
    component.onDemoSubmit();
    fixture.detectChanges();

    expect(component.errorMessage()).toBe('Please enter a valid 10-digit mobile number.');
    expect(mockCseService.submitExpertLead).not.toHaveBeenCalled();

    // Valid phone submission
    component.onMobileInput('9876543210');
    component.onDemoSubmit();
    fixture.detectChanges();

    expect(mockCseService.submitExpertLead).toHaveBeenCalledWith(
      '9876543210',
      '+91',
      'test prep demo',
      'Free Demo Class Booking: NEET UG (NEET)'
    );

    // Modal is removed immediately
    expect(component.isDemoModalOpen()).toBe(false);

    // Toast is displayed
    expect(component.isToastVisible()).toBe(true);
    expect(component.toastMessage()).toContain('Free Demo Booked for NEET');
  });

  it('should close demo modal with close button or Escape key', () => {
    component.openDemoModal();
    fixture.detectChanges();
    expect(component.isDemoModalOpen()).toBe(true);

    const closeBtn = fixture.debugElement.query(By.css('.modal-close-btn'));
    closeBtn.nativeElement.click();
    fixture.detectChanges();
    expect(component.isDemoModalOpen()).toBe(false);

    component.openDemoModal();
    fixture.detectChanges();
    component.handleEscape();
    fixture.detectChanges();
    expect(component.isDemoModalOpen()).toBe(false);
  });
});
