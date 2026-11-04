import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Icon } from '../../shared/ui/icon/icon';
import {
  MBBS_DESTINATION_COUNTRIES,
  MBBS_DESTINATIONS_META,
  getCountryMeta,
  getCountrySlug,
} from '../../shared/constants/destinations.constant';

@Component({
  selector: 'app-static-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet, Icon],
  templateUrl: './static-layout.html',
  styleUrl: './static-layout.scss',
})
export class StaticLayout {
  public readonly isScrolled = signal<boolean>(false);
  public readonly mobileNavOpen = signal<boolean>(false);
  public readonly activeMegaMenu = signal<'destinations' | 'neet' | null>(null);
  public readonly selectedCountry = signal<string | null>(null);

  private closeDropdownTimer: any = null;

  public readonly destinationCountries = MBBS_DESTINATION_COUNTRIES;
  public readonly destinationsMeta = MBBS_DESTINATIONS_META;
  public readonly getCountrySlug = getCountrySlug;
  public readonly getCountryMeta = getCountryMeta;

  @HostListener('window:scroll')
  public onWindowScroll(): void {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 40);
    }
  }

  public toggleDestinations(): void {
    this.cancelCloseDropdown();
    this.activeMegaMenu.update((curr) => (curr === 'destinations' ? null : 'destinations'));
  }

  public openDestinations(): void {
    this.cancelCloseDropdown();
    this.activeMegaMenu.set('destinations');
  }

  public onSelectCountry(country: string): void {
    this.selectedCountry.set(null);
    this.closeMegaMenu();
  }

  public toggleTestPrep(): void {
    this.cancelCloseDropdown();
    this.activeMegaMenu.update((curr) => (curr === 'neet' ? null : 'neet'));
  }

  public openTestPrep(): void {
    this.cancelCloseDropdown();
    this.activeMegaMenu.set('neet');
  }

  public closeMegaMenu(): void {
    this.activeMegaMenu.set(null);
  }

  public scheduleCloseDropdown(): void {
    this.cancelCloseDropdown();
    this.closeDropdownTimer = setTimeout(() => {
      this.closeMegaMenu();
    }, 220);
  }

  public cancelCloseDropdown(): void {
    if (this.closeDropdownTimer) {
      clearTimeout(this.closeDropdownTimer);
      this.closeDropdownTimer = null;
    }
  }

  public toggleMobileNav(): void {
    this.mobileNavOpen.update((open) => !open);
  }

  public closeMobileNav(): void {
    this.mobileNavOpen.set(false);
    this.closeMegaMenu();
  }
}
