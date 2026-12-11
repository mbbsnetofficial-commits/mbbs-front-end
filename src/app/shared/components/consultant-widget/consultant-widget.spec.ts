import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { ConsultantWidget } from './consultant-widget';
import { CseService } from '../../services/cse.service';
import { environment } from '../../../../environments/environment';
import { hmacSha256Hex } from '../../utils/hmac.utils';

describe('ConsultantWidget', () => {
  let component: ConsultantWidget;
  let fixture: ComponentFixture<ConsultantWidget>;
  let mockCseService: { submitExpertLead: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    sessionStorage.clear();
    mockCseService = {
      submitExpertLead: vi.fn().mockReturnValue(of({ status: 'success', message: 'Saved' })),
    };

    await TestBed.configureTestingModule({
      imports: [ConsultantWidget],
      providers: [provideRouter([]), { provide: CseService, useValue: mockCseService }],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultantWidget);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should render open by default with Available to connect badge, Let\'s Speak, WhatsApp, and Privacy Policy', () => {
    const widget = fixture.debugElement.query(By.css('.consultant-widget'));
    expect(widget).toBeTruthy();
    expect(widget.nativeElement.textContent).toContain('Speak with a Consultant');
    expect(widget.nativeElement.textContent).toContain('Available to connect');
    expect(widget.nativeElement.textContent).toContain("Let's Speak");
    expect(widget.nativeElement.textContent).toContain('WhatsApp');

    const privacyLink = fixture.debugElement.query(By.css('.consultant-legal a'));
    expect(privacyLink.attributes['routerLink']).toBe('/privacy-policy');
  });

  it('should minimize to launcher on close and reopen when launcher is clicked', () => {
    const closeBtn = fixture.debugElement.query(By.css('.consultant-close-btn'));
    closeBtn.nativeElement.click();
    fixture.detectChanges();

    expect(component.isOpen()).toBe(false);
    expect(sessionStorage.getItem('mbbs_consultant_widget_dismissed')).toBe('1');
    expect(fixture.debugElement.query(By.css('.consultant-widget'))).toBeNull();

    const launcher = fixture.debugElement.query(By.css('.consultant-launcher'));
    expect(launcher).toBeTruthy();
    launcher.nativeElement.click();
    fixture.detectChanges();

    expect(component.isOpen()).toBe(true);
    expect(sessionStorage.getItem('mbbs_consultant_widget_dismissed')).toBeNull();
  });

  it('should validate mobile number before submitting Let\'s Speak', () => {
    component.mobileNumber.set('123');
    component.onLetsSpeak();
    fixture.detectChanges();

    expect(component.errorMessage()).toBe('Please enter a valid 10-digit mobile number.');
    expect(component.isSubmitted()).toBe(false);
    expect(mockCseService.submitExpertLead).not.toHaveBeenCalled();
  });

  it('should submit floating consultant lead via CseService when Let\'s Speak is clicked', () => {
    component.countryCode.set('+91');
    component.onMobileInput('9876543210');
    component.onLetsSpeak();
    fixture.detectChanges();

    expect(mockCseService.submitExpertLead).toHaveBeenCalledWith(
      '9876543210',
      '+91',
      'floating-consultant-widget',
      "Speak with a Consultant Widget - Let's Speak"
    );
    expect(component.isSubmitted()).toBe(true);
    expect(fixture.debugElement.query(By.css('.consultant-success-state'))).toBeTruthy();
  });

  it('should expose official WhatsApp href and log lead on WhatsApp click when valid phone is present', () => {
    component.countryCode.set('+44');
    component.onMobileInput('7700900077');
    fixture.detectChanges();

    const waBtn = fixture.debugElement.query(By.css('.btn-whatsapp-connect'));
    expect(waBtn.nativeElement.getAttribute('href')).toContain('https://wa.me/917810028959');
    expect(waBtn.nativeElement.getAttribute('href')).toContain(encodeURIComponent('+44 7700900077'));

    component.onWhatsAppClick();

    expect(mockCseService.submitExpertLead).toHaveBeenCalledWith(
      '7700900077',
      '+44',
      'floating-consultant-whatsapp',
      'Speak with a Consultant Widget - WhatsApp Connect'
    );
  });
});

describe('ConsultantWidget -> PeopleIndex Website Enquiry Webhook Integration', () => {
  let component: ConsultantWidget;
  let fixture: ComponentFixture<ConsultantWidget>;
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
          lead_id: 'PI-L-widget-1',
          result: 'created',
          branch: 'Chennai',
          source: 'Website Enquiry',
          status: 'New',
        }),
    });
    vi.stubGlobal('fetch', fetchSpy);

    await TestBed.configureTestingModule({
      imports: [ConsultantWidget],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultantWidget);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it("should dispatch signed PeopleIndex website-enquiries webhook when Let's Speak is submitted", async () => {
    component.countryCode.set('+91');
    component.onMobileInput('9876543210');
    component.onLetsSpeak();

    const primaryReq = httpMock.expectOne(`${(environment as any).cseApiBaseUrl}/cse/expert-leads`);
    expect(primaryReq.request.method).toBe('POST');
    expect(primaryReq.request.body).toEqual({
      phone: '9876543210',
      country_code: '+91',
      source: 'floating-consultant-widget',
      notes: "Speak with a Consultant Widget - Let's Speak",
    });
    primaryReq.flush({ status: 'success', message: 'Lead saved' });

    await vi.waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledTimes(1);
    });

    const [webhookUrl, options] = fetchSpy.mock.calls[0];
    expect(webhookUrl).toBe((environment as any).peopleIndexWebhookUrl);
    expect(options.method).toBe('POST');
    expect(options.credentials).toBe('omit');
    expect(options.headers['X-Intake-Key']).toBe((environment as any).peopleIndexIntakeKey);

    const expectedSig = hmacSha256Hex(
      (environment as any).peopleIndexSigningSecret,
      `${options.body}\n${options.headers['X-Intake-Timestamp']}`
    );
    expect(options.headers['X-Intake-Signature']).toBe(expectedSig);

    const body = JSON.parse(options.body);
    expect(body.external_id).toMatch(/^mbbs-floating-consultant-widget-\d+-[a-z0-9]+$/);
    expect(body.name).toBe('MBBS.net Consultant Widget Callback');
    expect(body.phone).toEqual({ country_code: '91', number: '9876543210' });
    expect(body.comments).toContain('Form: Speak with a Consultant Widget');

    await vi.waitFor(() => {
      expect(component.isSubmitted()).toBe(true);
    });
  });
});
