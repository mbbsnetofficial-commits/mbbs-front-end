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

  it('should render floating card with place details, 4.8 rating and 139 reviews', () => {
    const cardEl = fixture.debugElement.query(By.css('.map-floating-card'));
    expect(cardEl).toBeTruthy();

    const titleEl = cardEl.query(By.css('.card-title'));
    expect(titleEl.nativeElement.textContent?.trim()).toBe('Madras Engineering College');

    const ratingVal = cardEl.query(By.css('.rating-val'));
    expect(ratingVal.nativeElement.textContent?.trim()).toBe('4.8');

    const reviewCount = cardEl.query(By.css('.rating-reviews'));
    expect(reviewCount.nativeElement.textContent?.trim()).toBe('(139)');
  });

  it('should provide external Google Maps links for "Open in Maps" and directions', () => {
    const openMapsBtn = fixture.debugElement.query(By.css('.btn-open-maps'));
    expect(openMapsBtn).toBeTruthy();
    expect(openMapsBtn.nativeElement.getAttribute('href')).toContain('google.com/maps/search');
    expect(openMapsBtn.nativeElement.getAttribute('target')).toBe('_blank');

    const directionsBtn = fixture.debugElement.query(By.css('.btn-directions'));
    expect(directionsBtn).toBeTruthy();
    expect(directionsBtn.nativeElement.getAttribute('href')).toContain('google.com/maps/dir');
    expect(directionsBtn.nativeElement.getAttribute('target')).toBe('_blank');
  });

  it('should render responsive map iframe with sanitized embed URL', () => {
    const iframeEl = fixture.debugElement.query(By.css('.map-iframe'));
    expect(iframeEl).toBeTruthy();
    expect(iframeEl.nativeElement.getAttribute('src')).toContain('maps.google.com/maps');
    expect(iframeEl.nativeElement.getAttribute('src')).toContain('Madras+Engineering+College');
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

  it('should render phone number and direct call button inside the floating place card', () => {
    const cardPhoneLink = fixture.debugElement.query(By.css('.card-phone-link'));
    expect(cardPhoneLink).toBeTruthy();
    expect(cardPhoneLink.nativeElement.textContent?.trim()).toBe('+91 78100 28959');
    expect(cardPhoneLink.nativeElement.getAttribute('href')).toBe('tel:+917810028959');

    const cardCallBtn = fixture.debugElement.query(By.css('.map-floating-card .btn-call'));
    expect(cardCallBtn).toBeTruthy();
    expect(cardCallBtn.nativeElement.getAttribute('href')).toBe('tel:+917810028959');
  });
});

