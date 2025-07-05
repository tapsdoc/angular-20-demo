import { Routes } from '@angular/router';

export const DependencyInjectionRoutes: Routes = [
  { path: '', redirectTo: 'resolution-modifiers', pathMatch: 'full' },
  {
    path: 'resolution-modifiers',
    title: 'Resolution Modifiers',
    data: { breadcrumb: 'Resolution Modifiers' },
    loadComponent: async () =>
      import('@app/dependency-injection/resolution-modifiers').then(
        m => m.ResolutionModifiersComponent,
      ),
  },
  {
    path: 'dependency-providers',
    title: 'Dependency Providers',
    data: { breadcrumb: 'Dependency Providers' },
    loadComponent: async () =>
      (await import('@app/dependency-injection/dependency-providers')).DependencyProvidersComponent,
  },
  {
    path: 'injection-tokens',
    title: 'Injection Tokens',
    data: { breadcrumb: 'Injection Tokens' },
    loadComponent: async () =>
      (await import('@app/dependency-injection/injection-tokens')).InjectionTokensComponent,
  },
];
