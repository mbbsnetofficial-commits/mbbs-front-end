import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { ConsultantWidget } from './consultant-widget';
import { CseService } from '../../services/cse.service';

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
