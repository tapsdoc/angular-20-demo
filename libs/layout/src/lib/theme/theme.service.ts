import { effect, inject, Injectable, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export type ThemeMode = 'light' | 'dark' | 'system';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  public themeMode = signal<ThemeMode>('system');
  public isDarkMode = signal<boolean>(false);
  private document = inject(DOCUMENT);

  constructor() {
    const savedTheme = localStorage.getItem('theme-mode') as ThemeMode;
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      this.themeMode.set(savedTheme);
    }

    effect(() => {
      this.applyTheme(this.themeMode());
    });
    this.setupSystemThemeListener();
  }

  public setThemeMode(mode: ThemeMode): void {
    this.themeMode.set(mode);
  }

  private setupSystemThemeListener(): void {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

      if (this.themeMode() === 'system') {
        this.isDarkMode.set(mediaQuery.matches);
        this.updateDOMTheme(mediaQuery.matches);
      }

      mediaQuery.addEventListener('change', e => {
        if (this.themeMode() === 'system') {
          this.isDarkMode.set(e.matches);
          this.updateDOMTheme(e.matches);
        }
      });
    }
  }

  private applyTheme(mode: ThemeMode): void {
    let isDark = false;

    switch (mode) {
      case 'dark':
        isDark = true;
        break;
      case 'light':
        isDark = false;
        break;
      case 'system':
        if (typeof window !== 'undefined' && window.matchMedia) {
          isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        break;
    }

    this.isDarkMode.set(isDark);
    this.updateDOMTheme(isDark);
    localStorage.setItem('theme-mode', mode);
  }

  private updateDOMTheme(isDark: boolean): void {
    const body = this.document.body;
    const html = this.document.documentElement;

    if (isDark) {
      body.classList.add('dark');
      html.style.colorScheme = 'dark';
    } else {
      body.classList.remove('dark');
      html.style.colorScheme = 'light';
    }
  }
}
