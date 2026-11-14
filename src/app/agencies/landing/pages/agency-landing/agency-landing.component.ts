import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AgencyTokenService } from '../../../services/agency-token.service';

interface DestinationCard {
  country: string;
  flag: string;
  universitiesCount: string;
  tuitionRange: string;
  duration: string;
  highlights: string[];
}

@Component({
  selector: 'app-agency-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './agency-landing.component.html',
  styleUrls: ['./agency-landing.component.scss']
})
export class AgencyLandingComponent {
  readonly tokenService = inject(AgencyTokenService);
  private readonly fb = inject(FormBuilder);

  inquiryFormSubmitted = false;
  inquiryFormSuccess = false;

  readonly inquiryForm: FormGroup = this.fb.group({
    agency_name: ['', [Validators.required, Validators.minLength(3)]],
    contact_name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s\-]{8,20}$/)]],
    country: ['India', Validators.required],
    annual_volume: ['10-50', Validators.required],
    primary_interest: ['Both Direct Admissions & Collaborations', Validators.required]
  });

  readonly destinations: DestinationCard[] = [
    {
      country: 'Georgia',
      flag: '🇬🇪',
      universitiesCount: '18+ Medical Universities',
      tuitionRange: '$4,500 – $8,000 / year',
      duration: '6 Years (English Medium)',
      highlights: ['EU / Bologna Process aligned', 'USMLE & PLAB high pass rate', '100% English medium']
    },
    {
      country: 'Russia',
      flag: '🇷🇺',
      universitiesCount: '35+ Government Universities',
      tuitionRange: '$3,200 – $6,500 / year',
      duration: '6 Years (English Medium)',
      highlights: ['WHO & NMC Recognized', 'Top clinical exposure hospitals', 'Subsidized student housing']
    },
    {
      country: 'Uzbekistan',
      flag: '🇺🇿',
      universitiesCount: '12+ State Universities',
      tuitionRange: '$3,000 – $4,800 / year',
      duration: '5 + 1 Years Internship',
      highlights: ['Affordable living costs', 'Modern simulation centers', 'Direct flights from India']
    },
    {
      country: 'Kazakhstan',
      flag: '🇰🇿',
      universitiesCount: '14+ Universities',
      tuitionRange: '$3,500 – $5,500 / year',
      duration: '5 Years MBBS',
      highlights: ['Bilingual clinical faculty', 'NMC 2021 gazette compliant', 'Safe international campuses']
    },
    {
      country: 'Philippines',
      flag: '🇵🇭',
      universitiesCount: '10+ Medical Colleges',
      tuitionRange: '$4,000 – $7,000 / year',
      duration: 'BS-MD Dual Stage',
      highlights: ['US-pattern curriculum', '100% English-speaking environment', 'Highest FMGE success rate']
    }
  ];

  submitInquiry(): void {
    this.inquiryFormSubmitted = true;
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }

    // Simulate successful registration inquiry dispatch
    setTimeout(() => {
      this.inquiryFormSuccess = true;
      this.inquiryForm.reset({
        country: 'India',
        annual_volume: '10-50',
        primary_interest: 'Both Direct Admissions & Collaborations'
      });
      this.inquiryFormSubmitted = false;
    }, 600);
  }

  scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
