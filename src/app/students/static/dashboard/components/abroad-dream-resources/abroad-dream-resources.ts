import { ChangeDetectionStrategy, Component } from '@angular/core';

export interface ResourceGuideCard {
  readonly id: string;
  readonly title: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly pdfUrl: string;
  readonly filename: string;
  readonly description: string;
}

export const RESOURCE_GUIDES: readonly ResourceGuideCard[] = [
  {
    id: 'study-abroad',
    title: 'STUDY ABROAD',
    image: '/images/resources/study-abroad-3d.png',
    imageAlt: 'Study Medicine Abroad Guide 3D Illustration',
    pdfUrl: '/documents/MBBS_NET_Study_Medicine_Abroad_Guide.pdf',
    filename: 'MBBS_NET_Study_Medicine_Abroad_Guide.pdf',
    description: 'Destination comparison, medical university selection, licensing frameworks, and admission roadmap.',
  },
  {
    id: 'test-prep',
    title: 'TEST PREP',
    image: '/images/resources/test-prep-3d.png',
    imageAlt: 'Medical Entrance Test Preparation Guide 3D Illustration',
    pdfUrl: '/documents/MBBS_NET_Medical_Entrance_Test_Prep_Guide.pdf',
    filename: 'MBBS_NET_Medical_Entrance_Test_Prep_Guide.pdf',
    description: 'Complete exam patterns, scoring rubrics, and preparation strategies for NEET-UG, UCAT, and MCAT.',
  },
  {
    id: 'education-loan',
    title: 'EDUCATION LOAN',
    image: '/images/resources/education-loan-3d.png',
    imageAlt: 'Education Loan for Medical Studies Guide 3D Illustration',
    pdfUrl: '/documents/MBBS_NET_Education_Loan_Guide.pdf',
    filename: 'MBBS_NET_Education_Loan_Guide.pdf',
    description: 'Financial planning, secured vs unsecured loans, eligibility requirements, and repayment guidance.',
  },
  {
    id: 'scholarship',
    title: 'SCHOLARSHIP',
    image: '/images/resources/scholarship-3d.png',
    imageAlt: 'Medical Scholarship Discovery Guide 3D Illustration',
    pdfUrl: '/documents/MBBS_NET_Scholarship_Guide_and_App_Workflow.pdf',
    filename: 'MBBS_NET_Scholarship_Guide_and_App_Workflow.pdf',
    description: 'Merit and need-based international medical scholarships, eligibility criteria, and application files.',
  },
];

@Component({
  selector: 'app-abroad-dream-resources',
  imports: [],
  templateUrl: './abroad-dream-resources.html',
  styleUrl: './abroad-dream-resources.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AbroadDreamResources {
  readonly guides = RESOURCE_GUIDES;
  readonly heading = 'Everything you need for your Abroad dream';
  readonly subtitle =
    'Studying abroad can seem daunting and stressful, but there are some essential details you need to know before soaring high. We have made it simple for you. Here are some details about test-taking strategies, scholarships, education loans, and studying overseas. Please feel free to browse each section to get additional information and prepare yourself for achieving your dreams.';
}
