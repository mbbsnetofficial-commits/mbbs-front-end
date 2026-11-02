import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-contact-location-map',
  templateUrl: './contact-location-map.html',
  styleUrl: './contact-location-map.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactLocationMap {
  private readonly sanitizer = inject(DomSanitizer);

  readonly sectionHeading = 'Contact us';
  readonly locationSubtitle = 'M A D R A S   E N G I N E E R I N G   C O L L E G E';
  readonly locationAddress =
    'Tambaram Road, Vellarai (Chennai Metropolitan Area), Tamil Nadu - 602105, India';

  readonly phoneNumber = '+91 78100 28959';
  readonly phoneRaw = '+917810028959';
  readonly whatsappUrl =
    'https://wa.me/917810028959?text=Hi%20MBBS.net,%20I%20would%20like%20to%20connect%20with%20an%20admissions%20advisor';
  readonly emailAddress = 'support@mbbs.net';

  readonly placeName = 'Madras Engineering College';
  readonly placeAddress =
    'Tambaram Road, Vellarai (Chennai Metropolitan Area Sriperumbudur Taluk, Vellarai, Tamil Nadu 602105';
  readonly rating = '4.8';
  readonly reviewCount = '139';

  readonly mapsSearchUrl =
    'https://www.google.com/maps/search/?api=1&query=Madras+Engineering+College+Tambaram+Road+Vellarai+Tamil+Nadu+602105';
  readonly directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=Madras+Engineering+College+Tambaram+Road+Vellarai+Tamil+Nadu+602105';

  readonly rawEmbedUrl =
    'https://maps.google.com/maps?q=Madras+Engineering+College,+Tambaram+Road,+Vellarai,+Tamil+Nadu+602105&t=&z=15&ie=UTF8&iwloc=&output=embed';

  readonly safeEmbedUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(this.rawEmbedUrl);
}
