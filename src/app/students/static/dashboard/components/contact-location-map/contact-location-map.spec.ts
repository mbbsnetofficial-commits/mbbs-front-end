import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ContactLocationMap } from './contact-location-map';

describe('ContactLocationMap', () => {
  let component: ContactLocationMap;
  let fixture: ComponentFixture<ContactLocationMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactLocationMap],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactLocationMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create ContactLocationMap component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section heading "Contact us"', () => {
    const headingEl = fixture.debugElement.query(By.css('.contact-heading'));
    expect(headingEl).toBeTruthy();
    expect(headingEl.nativeElement.textContent?.trim()).toBe('Contact us');
  });

  it('should render location subtitle "M A D R A S   E N G I N E E R I N G   C O L L E G E"', () => {
    const subtitleEl = fixture.debugElement.query(By.css('.location-subtitle'));
    expect(subtitleEl).toBeTruthy();
    expect(subtitleEl.nativeElement.textContent?.trim()).toBe(
      'M A D R A S   E N G I N E E R I N G   C O L L E G E'
    );
  });

  it('should render location address for Madras Engineering College in Vellarai', () => {
    const addressEl = fixture.debugElement.query(By.css('.location-address'));
    expect(addressEl).toBeTruthy();
    expect(addressEl.nativeElement.textContent).toContain('Tambaram Road, Vellarai');
    expect(addressEl.nativeElement.textContent).toContain('Tamil Nadu - 602105, India');
  });

  it('should render phone number +91 78100 28959 in the contact channels bar with tel: link', () => {
    const phonePill = fixture.debugElement.query(By.css('.channel-chip.phone-chip'));
    expect(phonePill).toBeTruthy();
    expect(phonePill.nativeElement.textContent).toContain('+91 78100 28959');
    expect(phonePill.nativeElement.getAttribute('href')).toBe('tel:+917810028959');
  });

  it('should render WhatsApp channel chip linking to +91 78100 28959', () => {
    const whatsappPill = fixture.debugElement.query(By.css('.channel-chip.whatsapp-chip'));
    expect(whatsappPill).toBeTruthy();
    expect(whatsappPill.nativeElement.textContent).toContain('+91 78100 28959');
    expect(whatsappPill.nativeElement.getAttribute('href')).toContain('wa.me/917810028959');
  });

  it('should render Email channel chip linking to support@mbbs.net', () => {
    const emailPill = fixture.debugElement.query(By.css('.channel-chip.email-chip'));
    expect(emailPill).toBeTruthy();
    expect(emailPill.nativeElement.textContent).toContain('support@mbbs.net');
    expect(emailPill.nativeElement.getAttribute('href')).toBe('mailto:support@mbbs.net');
  });

  it('should render responsive map iframe with sanitized embed URL and no duplicate overlay', () => {
    const iframeEl = fixture.debugElement.query(By.css('.map-iframe'));
    expect(iframeEl).toBeTruthy();
    expect(iframeEl.nativeElement.getAttribute('src')).toContain('maps.google.com/maps');
    expect(iframeEl.nativeElement.getAttribute('src')).toContain('Madras+Engineering+College');

    const duplicateOverlay = fixture.debugElement.query(By.css('.map-floating-card'));
    expect(duplicateOverlay).toBeNull();
  });
});
