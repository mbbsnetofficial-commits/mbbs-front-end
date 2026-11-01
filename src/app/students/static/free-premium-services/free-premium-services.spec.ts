import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { FreePremiumServices, FREE_PREMIUM_SERVICES } from './free-premium-services';

describe('FreePremiumServices Component', () => {
  let component: FreePremiumServices;
  let fixture: ComponentFixture<FreePremiumServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreePremiumServices],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(FreePremiumServices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the FreePremiumServices component', () => {
    expect(component).toBeTruthy();
  });

  it('should not render breadcrumb navigation in the UI', () => {
    const breadcrumb = fixture.debugElement.query(By.css('.breadcrumb-container'));
    expect(breadcrumb).toBeNull();
  });

  it('should render 12 services in the catalog and navigation', () => {
    expect(FREE_PREMIUM_SERVICES.length).toBe(12);
    expect(component.services.length).toBe(12);

    const cards = fixture.debugElement.queryAll(By.css('.service-detail-card'));
    expect(cards.length).toBe(12);

    const quickPills = fixture.debugElement.queryAll(By.css('.quick-jump-pill'));
    expect(quickPills.length).toBe(12);
  });

  it('should render hero title and 3D team illustration matching Image 1', () => {
    const headingEl = fixture.debugElement.query(By.css('.hero-main-heading'));
    expect(headingEl).toBeTruthy();
    expect(headingEl.nativeElement.textContent).toContain('Our wide');
    expect(headingEl.nativeElement.textContent).toContain('range of services');

    const teamImg = fixture.debugElement.query(By.css('.hero-team-image'));
    expect(teamImg).toBeTruthy();
    expect(teamImg.nativeElement.getAttribute('src')).toBe('/images/trial-banner.png');
  });

  it('should open expert modal when Request Callback button or card CTA is clicked', () => {
    expect(component.isExpertModalOpen()).toBe(false);

    const heroCta = fixture.debugElement.query(By.css('.request-callback-cta-btn'));
    expect(heroCta).toBeTruthy();
    expect(heroCta.nativeElement.textContent).toContain('Request Callback');

    heroCta.nativeElement.click();
    fixture.detectChanges();

    expect(component.isExpertModalOpen()).toBe(true);
    expect(fixture.debugElement.query(By.css('.expert-modal-backdrop'))).toBeTruthy();
  });

  it('should open modal with specific service context when card CTA is clicked', () => {
    const cardCtas = fixture.debugElement.queryAll(By.css('.service-cta-btn'));
    expect(cardCtas.length).toBe(12);

    cardCtas[0].nativeElement.click();
    fixture.detectChanges();

    expect(component.isExpertModalOpen()).toBe(true);
    expect(component.selectedService()?.title).toBe('Profile Evaluation');
  });

  it('should close expert modal on close button click and Escape key', () => {
    component.openExpertModal();
    fixture.detectChanges();
    expect(component.isExpertModalOpen()).toBe(true);

    const closeBtn = fixture.debugElement.query(By.css('.modal-close-btn'));
    expect(closeBtn).toBeTruthy();
    closeBtn.nativeElement.click();
    fixture.detectChanges();

    expect(component.isExpertModalOpen()).toBe(false);

    component.openExpertModal();
    fixture.detectChanges();
    expect(component.isExpertModalOpen()).toBe(true);

    component.handleEscape();
    fixture.detectChanges();
    expect(component.isExpertModalOpen()).toBe(false);
  });

  it('should validate and handle callback request submission in modal', () => {
    component.openExpertModal();
    fixture.detectChanges();

    // Invalid phone number
    component.mobileNumber.set('123');
    const fakeEvent = { preventDefault: vi.fn() } as unknown as SubmitEvent;
    component.submitCallbackRequest(fakeEvent);

    expect(fakeEvent.preventDefault).toHaveBeenCalled();
    expect(component.callbackError()).toBe('Please enter a valid 10-digit mobile number');
    expect(component.callbackSubmitted()).toBe(false);

    // Valid phone number
    component.mobileNumber.set('9876543210');
    component.submitCallbackRequest(fakeEvent);

    expect(component.callbackError()).toBe('');
    expect(component.callbackSubmitted()).toBe(true);
  });
});
