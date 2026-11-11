import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgencyLandingComponent } from './agency-landing.component';
import { provideRouter } from '@angular/router';
import { AgencyTokenService } from '../../../services/agency-token.service';

describe('AgencyLandingComponent', () => {
  let component: AgencyLandingComponent;
  let fixture: ComponentFixture<AgencyLandingComponent>;
  let tokenService: AgencyTokenService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AgencyLandingComponent],
      providers: [
        AgencyTokenService,
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AgencyLandingComponent);
    component = fixture.componentInstance;
    tokenService = TestBed.inject(AgencyTokenService);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the agency landing component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with invalid inquiry form initially', () => {
    expect(component.inquiryForm.valid).toBe(false);
  });

  it('should validate inquiry form when valid data is provided', () => {
    component.inquiryForm.patchValue({
      agency_name: 'Apex Global Education Pvt Ltd',
      contact_name: 'Vikram Malhotra',
      email: 'vikram@apexeducation.com',
      phone: '+919876543210',
      country: 'India',
      annual_volume: '50-150',
      primary_interest: 'Both Direct Admissions & Collaborations'
    });

    expect(component.inquiryForm.valid).toBe(true);
  });

  it('should display destination cards', () => {
    expect(component.destinations.length).toBeGreaterThan(0);
    const countries = component.destinations.map(d => d.country);
    expect(countries).toContain('Georgia');
    expect(countries).toContain('Russia');
    expect(countries).toContain('Uzbekistan');
  });
});
