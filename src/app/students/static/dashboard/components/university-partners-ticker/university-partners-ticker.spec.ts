import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  UniversityPartnersTicker,
  ALL_PARTNER_UNIVERSITIES,
  ROW_1_UNIVERSITIES,
  ROW_2_UNIVERSITIES,
  ROW_3_UNIVERSITIES,
  ROW_4_UNIVERSITIES,
} from './university-partners-ticker';

describe('UniversityPartnersTicker Component', () => {
  let component: UniversityPartnersTicker;
  let fixture: ComponentFixture<UniversityPartnersTicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UniversityPartnersTicker],
    }).compileComponents();

    fixture = TestBed.createComponent(UniversityPartnersTicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create UniversityPartnersTicker component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the exact section heading matching reference image', () => {
    const headingEl = fixture.debugElement.query(By.css('.univ-partners-heading'));
    expect(headingEl).toBeTruthy();
    expect(headingEl.nativeElement.textContent.trim()).toBe('Our University Partners');
  });

  it('should have 136 unique partner universities in the dataset', () => {
    expect(ALL_PARTNER_UNIVERSITIES.length).toBe(136);

    const names = ALL_PARTNER_UNIVERSITIES.map((u) => u.name);
    const uniqueNames = new Set(names);
    expect(uniqueNames.size).toBe(136);

    // Verify key partner universities from the user prompt are present
    expect(names).toContain('Curtin University');
    expect(names).toContain('Griffith University');
    expect(names).toContain('Monash University');
    expect(names).toContain('University of Sydney');
    expect(names).toContain('Semmelweis University');
    expect(names).toContain('Trinity College Dublin');
    expect(names).toContain('King’s College London');
    expect(names).toContain('University of Edinburgh');
    expect(names).toContain('Charles University – Faculty (Hradec Králové)');
    expect(names).toContain('University of Malaya');
    expect(names).toContain('Jagiellonian University');
    expect(names).toContain('Carol Davila University of Medicine');
  });

  it('should partition universities into 4 balanced rows of 34 universities each', () => {
    expect(ROW_1_UNIVERSITIES.length).toBe(34);
    expect(ROW_2_UNIVERSITIES.length).toBe(34);
    expect(ROW_3_UNIVERSITIES.length).toBe(34);
    expect(ROW_4_UNIVERSITIES.length).toBe(34);

    expect(component.row1.length).toBe(68); // 34 doubled for seamless marquee
    expect(component.row2.length).toBe(68);
    expect(component.row3.length).toBe(68);
    expect(component.row4.length).toBe(68);
  });

  it('should render 4 distinct scrolling row wrappers', () => {
    const rowWrappers = fixture.debugElement.queryAll(By.css('.univ-row-wrapper'));
    expect(rowWrappers.length).toBe(4);
  });

  it('should render left and right gradient blur masks for edge fade', () => {
    const leftMask = fixture.debugElement.query(By.css('.scroll-fade-left'));
    const rightMask = fixture.debugElement.query(By.css('.scroll-fade-right'));

    expect(leftMask).toBeTruthy();
    expect(rightMask).toBeTruthy();
  });

  it('should render university logo cards with emblem SVG and brand typography matching reference design', () => {
    const cards = fixture.debugElement.queryAll(By.css('.univ-card'));
    expect(cards.length).toBeGreaterThan(100);

    const firstCard = cards[0];
    const emblemEl = firstCard.query(By.css('.univ-emblem-box'));
    const svgEl = firstCard.query(By.css('.univ-emblem-svg'));
    const brandMainEl = firstCard.query(By.css('.univ-brand-main'));
    const brandSubEl = firstCard.query(By.css('.univ-brand-sub'));

    expect(emblemEl).toBeTruthy();
    expect(svgEl).toBeTruthy();
    expect(brandMainEl).toBeTruthy();
    expect(brandMainEl.nativeElement.textContent.trim().length).toBeGreaterThan(0);
    expect(brandSubEl).toBeTruthy();
    expect(brandSubEl.nativeElement.textContent.trim().length).toBeGreaterThan(0);
  });
});
