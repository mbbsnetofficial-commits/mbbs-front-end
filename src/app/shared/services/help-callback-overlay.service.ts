import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

const SEEN_STORAGE_KEY = 'mbbs_help_overlay_seen';

@Injectable({
  providedIn: 'root',
})
export class HelpCallbackOverlayService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly isOpen = signal<boolean>(false);

  private autoTimer: ReturnType<typeof setTimeout> | null = null;
  private exitArmedAt = 0;
  private listenersAttached = false;

  private readonly handleMouseLeave = (event: MouseEvent): void => {
    if (event.clientY > 8 || this.isOpen() || this.hasBeenSeen()) {
      return;
    }
    if (Date.now() - this.exitArmedAt < 3000) {
      return;
    }
    this.open();
  };

  open(): void {
    this.clearAutoTimer();
    this.markSeen();
    this.isOpen.set(true);
  }

  close(): void {
    this.markSeen();
    this.isOpen.set(false);
  }

  hasBeenSeen(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return true;
    }
    try {
      return sessionStorage.getItem(SEEN_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  markSeen(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      sessionStorage.setItem(SEEN_STORAGE_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
  }

  /**
   * Arms exit-intent and a 20s idle trigger once per browser session.
   */
  armAutoTriggers(): void {
    if (!isPlatformBrowser(this.platformId) || this.hasBeenSeen() || this.listenersAttached) {
      return;
    }

    this.exitArmedAt = Date.now();
    this.listenersAttached = true;

    if (typeof document !== 'undefined') {
      document.addEventListener('mouseleave', this.handleMouseLeave);
    }

    this.clearAutoTimer();
    this.autoTimer = setTimeout(() => {
      if (!this.isOpen() && !this.hasBeenSeen()) {
        this.open();
      }
    }, 20000);
  }

  disarmAutoTriggers(): void {
    this.clearAutoTimer();
    if (this.listenersAttached && typeof document !== 'undefined') {
      document.removeEventListener('mouseleave', this.handleMouseLeave);
    }
    this.listenersAttached = false;
  }

  private clearAutoTimer(): void {
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
  }
}
