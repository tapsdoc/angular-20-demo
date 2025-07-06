import { Routes } from '@angular/router';

export const ComponentRoutes: Routes = [
  { path: '', redirectTo: 'change-detection', pathMatch: 'full' },
  {
    path: 'change-detection',
    title: 'Change Detection',
    data: { breadcrumb: 'Change Detection' },
    loadComponent: async () =>
      (await import('@app/components/change-detection')).ChangeDetectionComponent,
  },
  {
    path: 'deferrable-views',
    title: 'Deferrable Views',
    data: { breadcrumb: 'Deferrable Views' },
    loadComponent: async () =>
      (await import('@app/components/deferrable-views')).DeferrableViewsComponent,
  },
  {
    path: 'content-projection',
    title: 'Content Projection',
    data: { breadcrumb: 'Content Projection' },
    loadComponent: async () =>
      (await import('@app/components/content-projection')).ContentProjectionComponent,
  },
  {
    path: 'template-outlets',
    title: 'Template Outlets',
    data: { breadcrumb: 'Template Outlets' },
    loadComponent: async () =>
      (await import('@app/components/template-outlets')).TemplateOutletsComponent,
  },
];
