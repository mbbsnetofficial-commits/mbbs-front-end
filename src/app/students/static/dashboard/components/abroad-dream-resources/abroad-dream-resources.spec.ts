import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  AbroadDreamResources,
  RESOURCE_GUIDES,
} from './abroad-dream-resources';

describe('AbroadDreamResources Component', () => {
  let component: AbroadDreamResources;
  let fixture: ComponentFixture<AbroadDreamResources>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbroadDreamResources],
    }).compileComponents();

    fixture = TestBed.createComponent(AbroadDreamResources);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the AbroadDreamResources component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the exact section heading and subtitle matching reference design', () => {
    const titleEl = fixture.debugElement.query(By.css('.abroad-dream-title'));
    const subtitleEl = fixture.debugElement.query(By.css('.abroad-dream-subtitle'));

    expect(titleEl).toBeTruthy();
    expect(titleEl.nativeElement.textContent.trim()).toBe('Everything you need for your Abroad dream');

    expect(subtitleEl).toBeTruthy();
    expect(subtitleEl.nativeElement.textContent).toContain('Studying abroad can seem daunting and stressful');
  });

  it('should render all 4 downloadable guide resource cards', () => {
    const cards = fixture.debugElement.queryAll(By.css('.resource-card'));
    expect(cards.length).toBe(4);

    const titles = cards.map((c) =>
      c.query(By.css('.resource-card-title')).nativeElement.textContent.trim()
    );
    expect(titles).toEqual(['STUDY ABROAD', 'TEST PREP', 'EDUCATION LOAN', 'SCHOLARSHIP']);
  });

  it('should configure direct PDF download links with correct filenames', () => {
    const downloadBtns = fixture.debugElement.queryAll(By.css('.resource-download-btn'));
    expect(downloadBtns.length).toBe(4);

    const expectedFiles = [
      'MBBS_NET_Study_Medicine_Abroad_Guide.pdf',
      'MBBS_NET_Medical_Entrance_Test_Prep_Guide.pdf',
      'MBBS_NET_Education_Loan_Guide.pdf',
      'MBBS_NET_Scholarship_Guide_and_App_Workflow.pdf',
    ];

    downloadBtns.forEach((btn, index) => {
      const anchor = btn.nativeElement as HTMLAnchorElement;
      expect(anchor.getAttribute('href')).toBe('/documents/' + expectedFiles[index]);
      expect(anchor.getAttribute('download')).toBe(expectedFiles[index]);
      expect(anchor.getAttribute('target')).toBe('_blank');
      expect(anchor.textContent?.trim()).toContain('Download');
    });
  });

  it('should render 3D illustrations for all 4 cards', () => {
    const images = fixture.debugElement.queryAll(By.css('.resource-card-img'));
    expect(images.length).toBe(4);

    images.forEach((imgEl, index) => {
      const img = imgEl.nativeElement as HTMLImageElement;
      expect(img.getAttribute('src')).toBe(RESOURCE_GUIDES[index].image);
      expect(img.getAttribute('alt')).toBeTruthy();
      expect(img.getAttribute('loading')).toBe('lazy');
    });
  });
});
