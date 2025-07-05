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
];
