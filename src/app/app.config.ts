import {
  ApplicationConfig,
  ErrorHandler,
  inject,
  Injector,
  provideAppInitializer,
  provideEnvironmentInitializer,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withInMemoryScrolling,
  withPreloading,
} from '@angular/router';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SplashScreenService } from '@app/layout';

// Factory function to initialize Feather icons
function initializeFeatherIcons(injector: Injector): () => Promise<void> {
  return () => {
    return new Promise<void>(resolve => {
      const registry = injector.get(MatIconRegistry);
      const domSanitizer = injector.get(DomSanitizer);

      // Function to register icons
      const registerIcons = () => {
        const windowWithFeather = window as unknown as {
          feather?: { icons: Record<string, { toSvg(): string }> };
        };

        if (windowWithFeather.feather && windowWithFeather.feather.icons) {
          const feather = windowWithFeather.feather;

          // Register each Feather icon as an SVG icon in the 'feather' namespace
          Object.keys(feather.icons).forEach(iconName => {
            try {
              const svg = feather.icons[iconName].toSvg();
              registry.addSvgIconLiteralInNamespace(
                'feather',
                iconName,
                domSanitizer.bypassSecurityTrustHtml(svg),
              );
            } catch (error) {
              console.error(`Error registering feather icon ${iconName}:`, error);
            }
          });

          console.log('Feather icons registered successfully');
          resolve();
        } else {
          // Retry after a short delay if the feather is not yet available
          setTimeout(registerIcons, 100);
        }
      };

      registerIcons();
    });
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideRouter(
      [
        {
          path: '',
          loadChildren: async () => (await import('@app/layout')).LayoutRoutes,
        },
      ],
      withPreloading(PreloadAllModules),
      withEnabledBlockingInitialNavigation(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
      withComponentInputBinding(),
    ),
    provideEnvironmentInitializer(() => inject(SplashScreenService)),
    provideAppInitializer(() => {
      const injector = inject(Injector);
      return initializeFeatherIcons(injector)();
    }),
    {
      provide: MatIconRegistry,
      useFactory: (injector: Injector): MatIconRegistry => {
        const httpClient = injector.get(HttpClient);
        const domSanitizer = injector.get(DomSanitizer);
        const document = injector.get(DOCUMENT);
        const errorHandler = injector.get(ErrorHandler);
        return new MatIconRegistry(httpClient, domSanitizer, document, errorHandler);
      },
      deps: [Injector],
    },
  ],
};
