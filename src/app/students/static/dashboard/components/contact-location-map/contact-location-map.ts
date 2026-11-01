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
