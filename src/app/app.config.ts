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
import { MatDialogModule } from '@angular/material/dialog';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { IconService, TitleStrategyService } from '@app/core/utils';
import { environment } from '../environments/environment';
import { API_URL, cacheInterceptor, ICONS_URL } from '@app/core/api';
import { provideLemonade } from '@app/third-party-wrappers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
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
      const iconService = inject(IconService);
      return iconService.loadAndRegisterIcons();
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
    { provide: ICONS_URL, useValue: environment['iconsUrl'] },
  ],
};
