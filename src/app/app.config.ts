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
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { IconService, TitleStrategyService } from '@app/core/utils';
import { environment } from '../environments/environment';
import { API_URL, ICONS_URL, retryInterceptor } from '@app/core/api';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptors([retryInterceptor])),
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
    provideAppInitializer(() => {
      const iconService = inject(IconService);
      return iconService.loadAndRegisterIcons();
    }),
    provideCharts(withDefaultRegisterables()),
    provideEnvironmentInitializer(() => inject(SplashScreenService)),
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: {
        appearance: 'outline',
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
