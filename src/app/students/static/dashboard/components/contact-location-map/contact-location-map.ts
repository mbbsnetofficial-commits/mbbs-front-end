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
  readonly locationSubtitle = 'M B B S . N E T   A N N A   N A G A R';
  readonly locationAddress =
    'New No. 61, Old No. A-11, First Floor, 2nd Avenue, Near Roundtana (Opposite Anna Nagar East Metro), A Block, Anna Nagar East, Chennai, Tamil Nadu - 600102, India';

  readonly phoneNumber = '+91 78100 28959';
  readonly phoneRaw = '+917810028959';
  readonly whatsappUrl =
    'https://wa.me/917810028959?text=Hi%20MBBS.net,%20I%20would%20like%20to%20connect%20with%20an%20admissions%20advisor';
  readonly emailAddress = 'support@mbbs.net';

  readonly placeName = 'MBBS.NET Anna Nagar';
  readonly placeAddress =
    'New No. 61, Old No. A-11, First Floor, 2nd Avenue, Near Roundtana, Opposite Anna Nagar East Metro, A Block, Anna Nagar East, Chennai, Tamil Nadu 600102';
  readonly rating = '4.9';
  readonly reviewCount = '480';

  readonly mapsSearchUrl =
    'https://www.google.com/maps/search/?api=1&query=MBBS.NET+Anna+Nagar+East+Chennai+Tamil+Nadu+600102';
  readonly directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=MBBS.NET+Anna+Nagar+East+Chennai+Tamil+Nadu+600102';

  readonly rawEmbedUrl =
    'https://maps.google.com/maps?q=MBBS.NET,+2nd+Avenue,+Anna+Nagar+East,+Chennai,+Tamil+Nadu+600102&t=&z=16&ie=UTF8&iwloc=&output=embed';

  readonly safeEmbedUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(this.rawEmbedUrl);
}
