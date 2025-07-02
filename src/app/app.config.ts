import {
  ApplicationConfig,
  ErrorHandler,
  Injector,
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
    // Custom MatIconRegistry provider
    {
      provide: MatIconRegistry,
      useFactory: (injector: Injector): MatIconRegistry => {
        const httpClient = injector.get(HttpClient);
        const domSanitizer = injector.get(DomSanitizer);
        const document = injector.get(DOCUMENT);
        const errorHandler = injector.get(ErrorHandler);
        const registry = new MatIconRegistry(httpClient, domSanitizer, document, errorHandler);

        registry.setDefaultFontSetClass('material-symbols-outlined');
        return registry;
      },
      deps: [Injector],
    },
  ],
};
