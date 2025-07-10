import {
  ApplicationConfig,
  ErrorHandler,
  importProvidersFrom,
  inject,
  Injector,
  provideAppInitializer,
  provideEnvironmentInitializer,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withInMemoryScrolling,
  withPreloading,
} from '@angular/router';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SplashScreenService } from '@app/layout';
import { MAT_DATE_FORMATS } from '@angular/material/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatDialogModule } from '@angular/material/dialog';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { TitleStrategyService } from '@app/core/utils';
import { environment } from '../environments/environment';
import { API_URL, cacheInterceptor } from '@app/core/api';
import { provideLemonade } from '@app/third-party-wrappers';

// Factory function to initialize Feather icons
function initializeFeatherIcons(injector: Injector): () => Promise<void> {
  return () => {
    return new Promise<void>(resolve => {
      const registry = injector.get(MatIconRegistry);
      const domSanitizer = injector.get(DomSanitizer);
      const registerIcons = () => {
        const windowWithFeather = window as unknown as {
          feather?: { icons: Record<string, { toSvg(): string }> };
        };

        if (windowWithFeather.feather && windowWithFeather.feather.icons) {
          const feather = windowWithFeather.feather;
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
          resolve();
        } else {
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
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([cacheInterceptor])),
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
    importProvidersFrom(MatDialogModule),
    provideAppInitializer(() => {
      const injector = inject(Injector);
      return initializeFeatherIcons(injector)();
    }),
    provideEnvironmentInitializer(() => inject(SplashScreenService)),
    provideLemonade({ includeMaterialIcons: true }),
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: {
        appearance: 'fill',
      },
    },
    {
      provide: MAT_DATE_FORMATS,
      useValue: {
        parse: { dateInput: 'dd/MM/yyyy', timeInput: 'HH:mm' },
        display: {
          dateInput: 'dd/MM/yyyy',
          monthYearLabel: 'MM yyyy',
          dateA11yLabel: 'dd/MM/yyyy',
          monthYearA11yLabel: 'MMMM yyyy',
          timeInput: 'HH:mm',
          timeOptionLabel: 'HH:mm',
        },
      },
    },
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
    { provide: TitleStrategy, useClass: TitleStrategyService },
    { provide: API_URL, useValue: environment['apiUrl'] },
  ],
};
