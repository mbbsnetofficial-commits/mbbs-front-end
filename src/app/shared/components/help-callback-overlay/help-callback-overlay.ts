import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CseService } from '../../services/cse.service';
import { HelpCallbackOverlayService } from '../../services/help-callback-overlay.service';

@Component({
  selector: 'app-help-callback-overlay',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './help-callback-overlay.html',
  styleUrl: './help-callback-overlay.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpCallbackOverlay implements OnInit, OnDestroy {
  readonly overlayService = inject(HelpCallbackOverlayService);
  private readonly cseService = inject(CseService, { optional: true });

  readonly mobileNumber = signal<string>('');
  readonly isSubmitting = signal<boolean>(false);
  readonly isSubmitted = signal<boolean>(false);
  readonly submittedNumber = signal<string>('');
  readonly errorMessage = signal<string>('');

  ngOnInit(): void {
    this.overlayService.armAutoTriggers();
  }

  ngOnDestroy(): void {
    this.overlayService.disarmAutoTriggers();
  }

  close(): void {
    this.overlayService.close();
    this.errorMessage.set('');
  }

  onMobileInput(value: string): void {
    const digits = (value || '').replace(/\D/g, '').slice(0, 10);
    this.mobileNumber.set(digits);
    if (this.errorMessage()) {
      this.errorMessage.set('');
    }
  }

  onSubmit(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (this.isSubmitting()) {
      return;
    }

    const digits = this.mobileNumber().trim().replace(/\D/g, '');
    if (digits.length !== 10) {
      this.errorMessage.set('Please enter a valid 10-digit mobile number.');
      return;
    }

    this.errorMessage.set('');
    this.isSubmitting.set(true);

    const notes = 'Do you want us to help you? - Fullscreen Callback CTA';
    if (!this.cseService) {
      this.handleSuccess(digits);
      return;
    }

    this.cseService
      .submitExpertLead(digits, '+91', 'fullscreen-help-callback-cta', notes)
      .subscribe({
        next: () => this.handleSuccess(digits),
        error: () => this.handleSuccess(digits),
      });
  }

  resetAndClose(): void {
    this.isSubmitted.set(false);
    this.submittedNumber.set('');
    this.mobileNumber.set('');
    this.errorMessage.set('');
    this.close();
  }

  private handleSuccess(digits: string): void {
    this.isSubmitting.set(false);
    this.submittedNumber.set(digits);
    this.isSubmitted.set(true);
    this.mobileNumber.set('');
    this.overlayService.markSeen();
  }

  @HostListener('document:keydown.escape')
  handleEscape(): void {
    if (this.overlayService.isOpen()) {
      this.close();
    }
  }
}
