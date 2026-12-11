import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { HelpCallbackOverlay } from './help-callback-overlay';
import { HelpCallbackOverlayService } from '../../services/help-callback-overlay.service';
import { CseService } from '../../services/cse.service';
import { environment } from '../../../../environments/environment';
import { hmacSha256Hex } from '../../utils/hmac.utils';

describe('HelpCallbackOverlay', () => {
  let component: HelpCallbackOverlay;
  let fixture: ComponentFixture<HelpCallbackOverlay>;
  let overlayService: HelpCallbackOverlayService;
  let mockCseService: { submitExpertLead: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    sessionStorage.clear();
    mockCseService = {
      submitExpertLead: vi.fn().mockReturnValue(of({ status: 'success', message: 'Saved' })),
    };

    await TestBed.configureTestingModule({
      imports: [HelpCallbackOverlay],
      providers: [provideRouter([]), { provide: CseService, useValue: mockCseService }],
    }).compileComponents();

    overlayService = TestBed.inject(HelpCallbackOverlayService);
    fixture = TestBed.createComponent(HelpCallbackOverlay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    overlayService.disarmAutoTriggers();
    overlayService.isOpen.set(false);
    sessionStorage.clear();
  });

  it('should open full-screen green CTA overlay with benefits, +91 input, Request Callback, and 250+ experts', () => {
    expect(fixture.debugElement.query(By.css('.help-cta-overlay'))).toBeNull();

    overlayService.open();
    fixture.detectChanges();

    const overlay = fixture.debugElement.query(By.css('.help-cta-overlay'));
    expect(overlay).toBeTruthy();
    expect(overlay.nativeElement.textContent).toContain('Do you want us to help you?');
    expect(overlay.nativeElement.textContent).toContain('No processing fee | Application fee waiver');
    expect(overlay.nativeElement.textContent).toContain('Request Callback');
    expect(overlay.nativeElement.textContent).toContain('250+');
    expect(overlay.nativeElement.textContent).toContain('EXPERTS ONLINE');

    const teamImg = fixture.debugElement.query(By.css('.experts-team-img'));
    expect(teamImg.nativeElement.getAttribute('src')).toBe('/images/medical-mentors-team.png');
  });

  it('should close on X button click and remember seen state in sessionStorage', () => {
    overlayService.open();
    fixture.detectChanges();

    const closeBtn = fixture.debugElement.query(By.css('.help-cta-close'));
    closeBtn.nativeElement.click();
    fixture.detectChanges();

    expect(overlayService.isOpen()).toBe(false);
    expect(sessionStorage.getItem('mbbs_help_overlay_seen')).toBe('1');
    expect(fixture.debugElement.query(By.css('.help-cta-overlay'))).toBeNull();
  });

  it('should validate 10-digit mobile number before submitting', () => {
    overlayService.open();
    component.mobileNumber.set('12345');
    component.onSubmit();
    fixture.detectChanges();

    expect(component.errorMessage()).toBe('Please enter a valid 10-digit mobile number.');
    expect(component.isSubmitted()).toBe(false);
    expect(mockCseService.submitExpertLead).not.toHaveBeenCalled();
  });

  it('should submit fullscreen-help-callback-cta lead and show confirmation state', () => {
    overlayService.open();
    component.onMobileInput('9876543210');
    component.onSubmit();
    fixture.detectChanges();

    expect(mockCseService.submitExpertLead).toHaveBeenCalledWith(
      '9876543210',
      '+91',
      'fullscreen-help-callback-cta',
      'Do you want us to help you? - Fullscreen Callback CTA'
    );
    expect(component.isSubmitted()).toBe(true);
    expect(fixture.debugElement.query(By.css('.help-cta-success'))).toBeTruthy();
  });

  it('should auto-open once after 20s if unseen and never re-open after dismissal', () => {
    vi.useFakeTimers();
    try {
      overlayService.disarmAutoTriggers();
      sessionStorage.clear();
      overlayService.isOpen.set(false);
      overlayService.armAutoTriggers();

      vi.advanceTimersByTime(19999);
      expect(overlayService.isOpen()).toBe(false);

      vi.advanceTimersByTime(1);
      expect(overlayService.isOpen()).toBe(true);

      overlayService.close();
      expect(overlayService.isOpen()).toBe(false);
      expect(overlayService.hasBeenSeen()).toBe(true);

      // Re-arming in the same session should not reopen
      overlayService.armAutoTriggers();
      vi.advanceTimersByTime(30000);
      expect(overlayService.isOpen()).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('HelpCallbackOverlay -> PeopleIndex Website Enquiry Webhook Integration', () => {
  let component: HelpCallbackOverlay;
  let fixture: ComponentFixture<HelpCallbackOverlay>;
  let overlayService: HelpCallbackOverlayService;
  let httpMock: HttpTestingController;
  let fetchSpy: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    sessionStorage.clear();
    fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      text: async () =>
        JSON.stringify({
          ok: true,
          lead_id: 'PI-L-help-cta-1',
          result: 'created',
          branch: 'Chennai',
          source: 'Website Enquiry',
          status: 'New',
        }),
    });
    vi.stubGlobal('fetch', fetchSpy);

    await TestBed.configureTestingModule({
      imports: [HelpCallbackOverlay],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    overlayService = TestBed.inject(HelpCallbackOverlayService);
    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(HelpCallbackOverlay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    overlayService.disarmAutoTriggers();
    overlayService.isOpen.set(false);
    httpMock.verify();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it('should dispatch signed PeopleIndex website-enquiries webhook on Request Callback submit', async () => {
    overlayService.open();
    fixture.detectChanges();

    component.onMobileInput('9876543210');
    component.onSubmit();

    const primaryReq = httpMock.expectOne(`${(environment as any).cseApiBaseUrl}/cse/expert-leads`);
    expect(primaryReq.request.body).toEqual({
      phone: '9876543210',
      country_code: '+91',
      source: 'fullscreen-help-callback-cta',
      notes: 'Do you want us to help you? - Fullscreen Callback CTA',
    });
    primaryReq.flush({ status: 'success', message: 'Saved' });

    await vi.waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledTimes(1);
    });

    const [webhookUrl, options] = fetchSpy.mock.calls[0];
    expect(webhookUrl).toBe((environment as any).peopleIndexWebhookUrl);
    expect(options.headers['X-Intake-Key']).toBe((environment as any).peopleIndexIntakeKey);

    const expectedSig = hmacSha256Hex(
      (environment as any).peopleIndexSigningSecret,
      `${options.body}\n${options.headers['X-Intake-Timestamp']}`
    );
    expect(options.headers['X-Intake-Signature']).toBe(expectedSig);

    const body = JSON.parse(options.body);
    expect(body.name).toBe('MBBS.net Fullscreen Callback CTA');
    expect(body.phone).toEqual({ country_code: '91', number: '9876543210' });
    expect(body.comments).toContain('Form: Do You Want Us To Help You CTA');

    await vi.waitFor(() => {
      expect(component.isSubmitted()).toBe(true);
    });
  });
});
