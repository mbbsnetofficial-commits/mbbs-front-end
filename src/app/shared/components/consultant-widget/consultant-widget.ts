import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CseService } from '../../services/cse.service';
import { HelpCallbackOverlayService } from '../../services/help-callback-overlay.service';

export interface CountryDialOption {
  readonly code: string;
  readonly flag: string;
  readonly label: string;
}

const DISMISSED_STORAGE_KEY = 'mbbs_consultant_widget_dismissed';
const OFFICIAL_WHATSAPP_NUMBER = '917810028959';

@Component({
  selector: 'app-consultant-widget',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './consultant-widget.html',
  styleUrl: './consultant-widget.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsultantWidget {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly cseService = inject(CseService, { optional: true });
  private readonly helpOverlayService = inject(HelpCallbackOverlayService, { optional: true });

  readonly countryOptions: readonly CountryDialOption[] = [
    { code: '+91', flag: '🇮🇳', label: 'India (+91)' },
    { code: '+44', flag: '🇬🇧', label: 'UK (+44)' },
    { code: '+1', flag: '🇺🇸', label: 'USA (+1)' },
    { code: '+971', flag: '🇦🇪', label: 'UAE (+971)' },
    { code: '+65', flag: '🇸🇬', label: 'Singapore (+65)' },
    { code: '+61', flag: '🇦🇺', label: 'Australia (+61)' },
    { code: '+7', flag: '🇷🇺', label: 'Russia (+7)' },
    { code: '+49', flag: '🇩🇪', label: 'Germany (+49)' },
  ];

  readonly isOpen = signal<boolean>(this.readInitialOpenState());
  readonly countryCode = signal<string>('+91');
  readonly mobileNumber = signal<string>('');
  readonly isSubmitting = signal<boolean>(false);
  readonly isSubmitted = signal<boolean>(false);
  readonly submittedNumber = signal<string>('');
  readonly errorMessage = signal<string>('');

  readonly whatsappHref = computed(() => {
    const digits = this.mobileNumber().replace(/\D/g, '');
    const baseMsg = digits
      ? `Hi MBBS.NET, I would like to speak with a Medical Admissions Consultant. My mobile number is ${this.countryCode()} ${digits}.`
      : 'Hi MBBS.NET, I would like to speak with a Medical Admissions Consultant.';
    return `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(baseMsg)}`;
  });

  private readInitialOpenState(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return true;
    }
    try {
      return sessionStorage.getItem(DISMISSED_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  }

  private persistDismissed(dismissed: boolean): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      if (dismissed) {
        sessionStorage.setItem(DISMISSED_STORAGE_KEY, '1');
      } else {
        sessionStorage.removeItem(DISMISSED_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors
    }
  }

  openWidget(): void {
    this.isOpen.set(true);
    this.persistDismissed(false);
  }

  closeWidget(): void {
    this.isOpen.set(false);
    this.errorMessage.set('');
    this.persistDismissed(true);
  }

  onCountryCodeChange(code: string): void {
    this.countryCode.set(code || '+91');
    if (this.errorMessage()) {
      this.errorMessage.set('');
    }
  }

  onMobileInput(value: string): void {
    const maxLen = this.countryCode() === '+91' ? 10 : 15;
    const digits = (value || '').replace(/\D/g, '').slice(0, maxLen);
    this.mobileNumber.set(digits);
    if (this.errorMessage()) {
      this.errorMessage.set('');
    }
  }

  private isValidPhone(digits: string, code: string): boolean {
    if (code === '+91') {
      return digits.length === 10;
    }
    return digits.length >= 7 && digits.length <= 15;
  }

  onLetsSpeak(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (this.isSubmitting()) {
      return;
    }

    const digits = this.mobileNumber().trim().replace(/\D/g, '');
    const code = this.countryCode();

    if (!this.isValidPhone(digits, code)) {
      this.errorMessage.set(
        code === '+91'
          ? 'Please enter a valid 10-digit mobile number.'
          : 'Please enter a valid mobile number.'
      );
      return;
    }

    this.errorMessage.set('');
    this.isSubmitting.set(true);

    const notes = "Speak with a Consultant Widget - Let's Speak";
    if (!this.cseService) {
      this.handleSubmitSuccess(digits);
      return;
    }

    this.cseService
      .submitExpertLead(digits, code, 'floating-consultant-widget', notes)
      .subscribe({
        next: () => this.handleSubmitSuccess(digits),
        error: () => this.handleSubmitSuccess(digits),
      });
  }

  onWhatsAppClick(): void {
    const digits = this.mobileNumber().trim().replace(/\D/g, '');
    const code = this.countryCode();
    if (this.cseService && this.isValidPhone(digits, code)) {
      this.cseService
        .submitExpertLead(
          digits,
          code,
          'floating-consultant-whatsapp',
          'Speak with a Consultant Widget - WhatsApp Connect'
        )
        .subscribe({ error: () => {} });
    }
  }

  resetForm(): void {
    this.isSubmitted.set(false);
    this.submittedNumber.set('');
    this.mobileNumber.set('');
    this.errorMessage.set('');
  }

  private handleSubmitSuccess(digits: string): void {
    this.isSubmitting.set(false);
    this.submittedNumber.set(digits);
    this.isSubmitted.set(true);
    this.mobileNumber.set('');
    this.helpOverlayService?.markSeen();
  }

  @HostListener('document:keydown.escape')
  handleEscape(): void {
    if (this.isOpen()) {
      this.closeWidget();
    }
  }
}
