import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

export interface SeoConfig {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
  schema?: object | object[];
}

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router, { optional: true });

  private readonly siteBaseUrl = 'https://mbbs.net';
  private readonly defaultTitle =
    'MBBS - Admission, Top Medical Colleges, Fees & Eligibility | MBBS.NET';
  private readonly defaultDescription =
    'Official MBBS admissions portal for 2026. Explore top NMC & WHO approved medical colleges in India and 20+ countries abroad with low fees, zero donation, NEET prep, and 1-on-1 doctor mentorship.';
  private readonly defaultKeywords =
    'MBBS, mbbs admission, mbbs in india, study mbbs abroad, mbbs fees, mbbs eligibility, nmc approved medical universities, who recognized medical colleges, neet prep, neet ug 2026, study medicine abroad, MBBS in Georgia, MBBS in Russia, MBBS in Uzbekistan, MBBS in Kazakhstan, medical entrance coaching, medical admissions guidance, medical counselling, doctor degree, mbbs course duration';
  private readonly defaultImage = 'https://mbbs.net/images/app-logo.png';

  private isInitialized = false;

  public initAutoTracking(): void {
    if (this.isInitialized || !this.router) return;
    this.isInitialized = true;

    // Apply initial SEO on start
    this.updateSeoForUrl(this.router.url);

    // Update SEO dynamically on every route change
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.updateSeoForUrl(event.urlAfterRedirects || event.url);
      });
  }

  public updateSeo(config: SeoConfig): void {
    const title = config.title ? `${config.title}` : this.defaultTitle;
    const description = config.description || this.defaultDescription;
    const keywords = config.keywords || this.defaultKeywords;
    const canonical = config.canonicalUrl || this.siteBaseUrl;
    const ogImage = config.ogImage || this.defaultImage;
    const ogType = config.ogType || 'website';

    // 1. Title Tag
    this.titleService.setTitle(title);

    // 2. Standard Meta Tags
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ name: 'keywords', content: keywords });
    this.metaService.updateTag({ name: 'author', content: 'MBBS.NET' });
    this.metaService.updateTag({ name: 'publisher', content: this.siteBaseUrl });

    // Robots indexing directives
    if (config.noIndex) {
      this.metaService.updateTag({ name: 'robots', content: 'noindex, nofollow' });
      this.metaService.updateTag({ name: 'googlebot', content: 'noindex, nofollow' });
    } else {
      this.metaService.updateTag({
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      });
      this.metaService.updateTag({
        name: 'googlebot',
        content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
      });
      this.metaService.updateTag({
        name: 'bingbot',
        content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
      });
    }

    // 3. OpenGraph Tags (Facebook, LinkedIn, Google Discover)
    this.metaService.updateTag({ property: 'og:site_name', content: 'MBBS.NET' });
    this.metaService.updateTag({ property: 'og:type', content: ogType });
    this.metaService.updateTag({ property: 'og:url', content: canonical });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: ogImage });
    this.metaService.updateTag({ property: 'og:image:alt', content: 'MBBS.NET Medical Education Portal' });
    this.metaService.updateTag({ property: 'og:locale', content: 'en_US' });

    // 4. Twitter Card Tags
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:site', content: '@mbbsnet' });
    this.metaService.updateTag({ name: 'twitter:creator', content: '@mbbsnet' });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: ogImage });

    // 5. Canonical URL Link Tag
    this.setCanonicalUrl(canonical);

    // 6. JSON-LD Structured Data
    if (config.schema) {
      this.setJsonLd(config.schema);
    }
  }

  private setCanonicalUrl(url: string): void {
    if (!this.document) return;
    let link: HTMLLinkElement | null = this.document.querySelector("link[rel='canonical']");
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(schema: object | object[]): void {
    if (!this.document) return;
    const scriptId = 'mbbs-route-schema';
    let script: HTMLScriptElement | null = this.document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.text = JSON.stringify(schema);
  }

  private updateSeoForUrl(rawUrl: string): void {
    const url = rawUrl.split('?')[0].split('#')[0] || '/';
    const canonical = `${this.siteBaseUrl}${url === '/' ? '' : url}`;

    if (url === '' || url === '/') {
      this.updateSeo({
        title: 'MBBS - Admission, Top Medical Colleges, Fees & Eligibility | MBBS.NET',
        description:
          'Official MBBS admissions portal for 2026. Explore top NMC & WHO approved medical colleges in India and 20+ countries abroad with low fees, zero donation, NEET prep, and 1-on-1 doctor mentorship.',
        keywords:
          'MBBS, mbbs admission, mbbs in india, study mbbs abroad, mbbs fees, mbbs eligibility, nmc approved medical universities, who recognized medical colleges, neet prep, neet ug 2026, study medicine abroad, MBBS in Georgia, MBBS in Russia, MBBS in Uzbekistan, MBBS in Kazakhstan, medical entrance coaching, medical admissions guidance, medical counselling, doctor degree, mbbs course duration',
        canonicalUrl: this.siteBaseUrl,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${this.siteBaseUrl}/#website`,
              url: this.siteBaseUrl,
              name: 'MBBS',
              alternateName: ['MBBS.NET', 'MBBS Admissions', 'Study MBBS', 'Study MBBS Abroad', 'MBBS in India'],
              description:
                'Official medical admissions portal for MBBS in India & abroad. Explore NMC & WHO accredited universities across 20+ countries.',
              potentialAction: {
                '@type': 'SearchAction',
                target: `${this.siteBaseUrl}/?s={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            },
            {
              '@type': ['EducationalOrganization', 'MedicalOrganization'],
              '@id': `${this.siteBaseUrl}/#organization`,
              name: 'MBBS.NET',
              url: this.siteBaseUrl,
              logo: `${this.siteBaseUrl}/images/app-logo.png`,
              image: `${this.siteBaseUrl}/images/app-logo.png`,
              description:
                'Premier medical education and admissions platform helping students secure MBBS admissions in NMC and WHO approved universities in India and overseas.',
              telephone: '+91-7810028959',
              email: 'contact@mbbs.net',
              knowsAbout: [
                'MBBS',
                'Bachelor of Medicine and Bachelor of Surgery',
                'Medical Education',
                'NEET UG 2026',
                'UCAT UK & ANZ',
                'NMC FMGL Regulations',
                'Medical Admissions',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-7810028959',
                contactType: 'customer support',
                areaServed: 'IN',
                availableLanguage: ['en', 'hi'],
              },
              sameAs: [
                'https://www.facebook.com/mbbsnet',
                'https://www.instagram.com/mbbsnet',
                'https://www.youtube.com/@mbbsnet',
                'https://twitter.com/mbbsnet',
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${this.siteBaseUrl}/#faq`,
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'What is MBBS and what is the course duration in India and abroad?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'MBBS stands for Bachelor of Medicine and Bachelor of Surgery. In India and NMC-compliant foreign universities, the course duration is typically 5.5 years, comprising 4.5 years of academic and clinical training followed by 1 year of compulsory rotating medical internship (CRMI).',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Is NEET qualification mandatory to study MBBS abroad?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. As per National Medical Commission (NMC) regulations, qualifying NEET-UG is strictly mandatory for all Indian students planning to study MBBS abroad. A qualified NEET score is valid for 3 years for foreign medical admissions.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Are foreign MBBS degrees valid for medical practice in India?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes, provided the degree complies with NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021: minimum 54 months course duration, 12 months internship at the same institution, English medium of instruction, and clearing the FMGE / NExT screening exam upon returning to India.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What are the top countries to study MBBS abroad for Indian students?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Top destinations include United Kingdom, Australia, Georgia, Russia, Uzbekistan, Kazakhstan, and the Philippines, offering WHO and NMC recognized medical curricula, world-class clinical hospital rotations, and affordable fees.',
                  },
                },
              ],
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${this.siteBaseUrl}/#breadcrumb`,
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${this.siteBaseUrl}/`,
                },
              ],
            },
          ],
        },
      });
    } else if (url === '/test-prep/neet') {
      this.updateSeo({
        title: 'NEET UG 2026 Preparation & Coaching | Target 680+ with MBBS.NET',
        description:
          'Comprehensive NEET UG 2026 preparation with MBBS.NET. NCERT line-by-line coverage for Biology, Chemistry & Physics, 50+ NTA simulation mock tests, 1-on-1 doctor doubt clearing, and MCC counselling assistance.',
        keywords:
          'NEET preparation, NEET UG 2026, NEET coaching, crack NEET, MBBS NEET cutoff, NEET mock tests, NEET biology NCERT line by line, NEET physics numerical tricks, MBBS admission through NEET',
        canonicalUrl: canonical,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: 'NEET UG 2026 Medical Entrance Preparation Course',
          description:
            'Comprehensive 120-hour medical entrance preparation covering NCERT line-by-line Biology, Chemistry, and Physics with doctor mentors.',
          provider: {
            '@type': 'Organization',
            name: 'MBBS.NET',
            sameAs: this.siteBaseUrl,
          },
          offers: {
            '@type': 'Offer',
            price: '9440',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
          },
        },
      });
    } else if (url === '/test-prep/ucat') {
      this.updateSeo({
        title: 'UCAT Preparation & Practice Tests | Study Medicine in UK & Australia | MBBS.NET',
        description:
          'Prepare for UCAT ANZ & UK with MBBS.NET. Timed subtest drills for Verbal Reasoning, Decision Making, Quantitative Reasoning, Abstract Reasoning, and Situational Judgement.',
        keywords:
          'UCAT prep, UCAT practice test, UCAT exam, study medicine in UK, study medicine in Australia, medical admissions UCAT',
        canonicalUrl: canonical,
      });
    } else if (url === '/study-in-uk') {
      this.updateSeo({
        title: 'Study MBBS in UK | Top Medical Universities, Fees & Admissions 2026 | MBBS.NET',
        description:
          'Study MBBS in the United Kingdom with MBBS.NET. GMC-accredited medical universities, scholarship opportunities, 2 years post-study work visa (PSW), and direct admission guidance.',
        keywords:
          'study MBBS in UK, MBBS in UK for Indian students, UK medical universities, MBBS fees in UK, GMC recognized medical schools, study medicine in UK',
        canonicalUrl: canonical,
      });
    } else if (url.startsWith('/study-in-')) {
      const countrySlug = url.replace('/study-in-', '');
      const formattedCountry = countrySlug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

      this.updateSeo({
        title: `Study MBBS in ${formattedCountry} | NMC & WHO Approved Medical Universities | MBBS.NET`,
        description: `Complete guide to studying MBBS in ${formattedCountry}. NMC & WHO compliant medical programs, 100% English medium, affordable tuition fees, hostel facilities, and direct admission with zero donation through MBBS.NET.`,
        keywords: `study MBBS in ${formattedCountry}, MBBS in ${formattedCountry} fees, ${formattedCountry} medical universities for Indian students, NMC approved universities in ${formattedCountry}, MBBS admission ${formattedCountry}`,
        canonicalUrl: canonical,
      });
    } else if (url === '/education-loan') {
      this.updateSeo({
        title: 'Education Loan for MBBS Abroad & in India | Low Interest Rates | MBBS.NET',
        description:
          'Secure 100% financing for your medical degree. Collateral and non-collateral education loans for MBBS in India & abroad from leading nationalized and private banks through MBBS.NET.',
        keywords:
          'education loan for MBBS abroad, medical education loan, MBBS study loan, student loan without collateral, SBI education loan for MBBS abroad',
        canonicalUrl: canonical,
      });
    } else if (url === '/free-premium-services') {
      this.updateSeo({
        title: 'Free Premium Medical Services & Counselling | MBBS.NET',
        description:
          'Comprehensive 100% free medical admission services: profile evaluation, university shortlisting, documentation apostille, visa stamping, and arrival support by MBBS.NET.',
        keywords:
          'free medical counselling, MBBS admission services, MBBS abroad consultant free, university shortlisting, student visa assistance',
        canonicalUrl: canonical,
      });
    } else if (url === '/terms-and-conditions') {
      this.updateSeo({
        title: 'Terms and Conditions | MBBS.NET',
        description: 'Terms of service and legal conditions governing the use of the MBBS.NET medical education portal.',
        canonicalUrl: canonical,
        noIndex: false,
      });
    } else if (url === '/privacy-policy') {
      this.updateSeo({
        title: 'Privacy Policy | MBBS.NET',
        description: 'Privacy and data protection policy of MBBS.NET regarding student information and lead submissions.',
        canonicalUrl: canonical,
        noIndex: false,
      });
    }
  }
}
