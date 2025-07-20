import { Routes } from '@angular/router';

export const ComponentRoutes: Routes = [
  { path: '', redirectTo: 'dynamic-components', pathMatch: 'full' },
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
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      {
        path: 'products',
        title: 'Products',
        data: { breadcrumb: { skip: true } },
        children: [
          {
            path: '',
            data: { breadcrumb: 'Products' },
            loadComponent: async () =>
              (await import('@app/components/deferrable-views')).FeatureProductListComponent,
          },
          {
            path: ':productId',
            data: { breadcrumb: { label: 'Product', alias: 'product' } },
            loadComponent: async () =>
              (await import('@app/components/deferrable-views')).FeatureProductDetailComponent,
          },
        ],
      },
    ],
  },
  {
    path: 'content-projection',
    title: 'Content Projection',
    data: { breadcrumb: 'Content Projection' },
    loadComponent: async () =>
      (await import('@app/components/content-projection')).ContentProjectionComponent,
  },
  {
    path: 'dynamic-components',
    title: 'Dynamic Components',
    data: { breadcrumb: 'Component Outlets' },
    children: [
      { path: '', redirectTo: 'view-container-ref', pathMatch: 'full' },
      {
        path: 'view-container-ref',
        title: 'View Container Ref',
        data: { breadcrumb: { skip: true } },
        loadComponent: async () =>
          (await import('@app/components/dynamic-components/view-container-ref'))
            .ViewContainerRefComponent,
      },
      {
        path: 'component-outlets',
        title: 'Weather Dashboard',
        data: { breadcrumb: 'Weather Dashboard' },
        loadComponent: async () =>
          (await import('@app/components/component-outlets')).WeatherDashboardComponent,
      },
    ],
  },
  {
    path: 'template-outlets',
    title: 'Template Outlets',
    data: { breadcrumb: 'Template Outlets' },
    loadComponent: async () =>
      (await import('@app/components/template-outlets')).TemplateOutletsComponent,
  },
];
