import { DOCUMENT, inject, Injectable } from '@angular/core';

@Injectable()
export class ChartColorUtil {
  private readonly document = inject(DOCUMENT);

  getColorFromCSSVariable(variableName: string): string {
    if (typeof this.document === 'undefined' || !this.document.documentElement) {
      return this.getFallbackColor(variableName);
    }

    const value = getComputedStyle(this.document.documentElement)
      .getPropertyValue(variableName)
      .trim();

    if (value.includes('light-dark')) {
      return this.parseLightDarkFunction(value);
    }

    return this.convertToRGB(value) || this.getFallbackColor(variableName);
  }

  getGreenRedColor(value: number): string {
    return value >= 0 ? '34, 197, 94' : '239, 68, 68';
  }

  private parseLightDarkFunction(lightDarkValue: string): string {
    const match = lightDarkValue.match(/light-dark\(([^,]+),\s*([^)]+)\)/);
    if (!match) return this.getFallbackColor('--mat-sys-primary');

    const lightColor = match[1].trim();
    const darkColor = match[2].trim();
    const isDarkMode =
      this.document?.defaultView?.matchMedia &&
      this.document.defaultView.matchMedia('(prefers-color-scheme: dark)').matches;

    const selectedColor = isDarkMode ? darkColor : lightColor;
    return this.convertToRGB(selectedColor) || this.getFallbackColor('--mat-sys-primary');
  }

  private convertToRGB(color: string): string | null {
    if (!color) return null;

    if (color.startsWith('rgb')) {
      const match = color.match(/rgb\(([^)]+)\)/);
      return match ? match[1] : null;
    }

    if (color.startsWith('#')) {
      const hex = color.slice(1);
      if (hex.length === 6) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        return `${r}, ${g}, ${b}`;
      }
    }

    return null;
  }

  private getFallbackColor(variableName: string): string {
    const fallbackColors: Record<string, string> = {
      '--mat-sys-primary': '37, 99, 235',
      '--mat-sys-secondary': '98, 117, 175',
      '--mat-sys-tertiary': '124, 58, 237',
      '--mat-sys-on-surface': '25, 27, 35',
      '--mat-sys-surface-container-high': '57, 59, 68',
      '--mat-sys-outline': '67, 70, 85',
      '--mat-sys-on-surface-variant': '67, 70, 85',
      '--mat-sys-outline-variant': '67, 70, 85',
    };

    return fallbackColors[variableName] || '0, 0, 0';
  }
}
