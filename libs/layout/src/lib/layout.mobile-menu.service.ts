import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LayoutMobileMenuService {
  // Signal to track if the mobile menu is open
  private readonly _isMobileMenuOpen = signal<boolean>(false);

  // Expose the mobile menu state as a readonly signal
  readonly isMobileMenuOpen = this._isMobileMenuOpen.asReadonly();

  // Toggle the mobile menu state
  toggleMobileMenu(): void {
    this._isMobileMenuOpen.update(state => !state);
  }

  // Close the mobile menu
  closeMobileMenu(): void {
    this._isMobileMenuOpen.set(false);
  }
}