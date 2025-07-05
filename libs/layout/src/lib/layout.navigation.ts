import { Injectable, signal } from '@angular/core';
import { NavItem } from './layout.types';

@Injectable({
  providedIn: 'root',
})
export class LayoutNavigationService {
  private readonly _navigationItems = signal<NavItem[]>([
    {
      type: 'basic',
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'home',
    },
    {
      type: 'group',
      label: 'Components',
      children: [
        {
          type: 'basic',
          label: 'Change Detection',
          path: '/components/change-detection',
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Dependency Injection',
      children: [
        {
          type: 'basic',
          label: 'Resolution Modifiers',
          path: '/dependency-injection/resolution-modifiers',
        },
        {
          type: 'basic',
          label: 'Dependency Providers',
          path: '/dependency-injection/dependency-providers',
        },
        {
          type: 'basic',
          label: 'Injection Tokens',
          path: '/dependency-injection/injection-tokens',
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Forms',
      icon: 'globe',
      children: [
        {
          type: 'basic',
          label: 'Reactive Forms',
          path: '/forms/reactive',
          icon: 'type',
        },
        {
          type: 'basic',
          label: 'Template Driven Forms',
          path: '/forms/template-driven',
          icon: 'droplet',
        },
        {
          type: 'basic',
          label: 'Dynamic Forms',
          path: '/forms/dynamic',
          icon: 'feather',
        },
      ],
    },
  ]);

  readonly navigationItems = this._navigationItems.asReadonly();
}
