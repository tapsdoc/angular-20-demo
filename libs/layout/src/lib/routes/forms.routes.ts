import { Routes } from '@angular/router';

export const FormsRoutes: Routes = [
  { path: '', redirectTo: 'reactive-forms', pathMatch: 'full' },
  {
    path: 'reactive',
    title: 'Reactive Forms',
    data: { breadcrumb: 'Reactive Forms' },
    loadComponent: async () =>
      import('@app/forms/reactive-forms').then(m => m.ReactiveFormsComponent),
  },
  {
    path: 'dynamic',
    title: 'Dynamic Forms',
    data: { breadcrumb: 'Reactive Forms' },
    loadComponent: async () =>
      import('@app/forms/reactive-forms').then(m => m.ReactiveFormsComponent),
  },
];
