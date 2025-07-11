// libs/core/utils/src/lib/icon.service.ts
import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { ICONS_URL } from '@app/core/api';

@Injectable({ providedIn: 'root' })
export class IconService {
  private readonly iconsUrl = inject(ICONS_URL);
  private readonly document = inject(DOCUMENT);
  private readonly matIconRegistry = inject(MatIconRegistry);
  private readonly domSanitizer = inject(DomSanitizer);
  private scriptLoaded = false;

  /**
   * Loads the Feather icons script and registers all icons
   */
  loadAndRegisterIcons(): Promise<void> {
    if (this.scriptLoaded) {
      return Promise.resolve();
    }

    return new Promise<void>(resolve => {
      // Create script element
      const script = this.document.createElement('script');
      script.src = this.iconsUrl;
      script.defer = true;
      script.onload = () => {
        this.registerFeatherIcons().then(() => {
          this.scriptLoaded = true;
          resolve();
        });
      };

      // Append to document head
      this.document.head.appendChild(script);
    });
  }

  /**
   * Registers all Feather icons with the MatIconRegistry
   */
  private registerFeatherIcons(): Promise<void> {
    return new Promise<void>(resolve => {
      const registerIcons = () => {
        const windowWithFeather = window as unknown as {
          feather?: { icons: Record<string, { toSvg(): string }> };
        };

        if (windowWithFeather.feather && windowWithFeather.feather.icons) {
          const feather = windowWithFeather.feather;
          Object.keys(feather.icons).forEach(iconName => {
            try {
              const svg = feather.icons[iconName].toSvg();
              this.matIconRegistry.addSvgIconLiteralInNamespace(
                'feather',
                iconName,
                this.domSanitizer.bypassSecurityTrustHtml(svg),
              );
            } catch (error) {
              console.error(`Error registering feather icon ${iconName}:`, error);
            }
          });
          resolve();
        } else {
          setTimeout(registerIcons, 100);
        }
      };
      registerIcons();
    });
  }
}
