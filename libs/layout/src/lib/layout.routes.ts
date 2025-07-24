import { Route } from '@angular/router';

export const LayoutRoutes: Route[] = [
  {
    path: '',
    loadComponent: async () => (await import('./layout.component')).LayoutComponent,
    children: [
      { path: '', redirectTo: 'components', pathMatch: 'full' },
      {
        path: 'components',
        title: 'Components',
        loadChildren: async () => (await import('./routes/component.routes')).ComponentRoutes,
      },
      {
        path: 'forms',
        title: 'Forms',
        loadChildren: async () => (await import('./routes/forms.routes')).FormsRoutes,
      },
      {
        path: 'dependency-injection',
        title: 'Dependency Injection',
        loadChildren: async () =>
          (await import('./routes/dependency-injection.routes')).DependencyInjectionRoutes,
      },
    ],
  },
];
