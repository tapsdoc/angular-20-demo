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
      icon: 'layers',
      children: [
        {
          type: 'basic',
          label: 'Change Detection',
          path: '/components/change-detection',
          icon: 'refresh-cw',
        },
        {
          type: 'basic',
          label: 'Deferrable Views',
          path: '/components/deferrable-views',
          icon: 'eye',
        },
        {
          type: 'basic',
          label: 'Content Projection',
          path: '/components/content-projection',
          icon: 'box',
        },
        {
          type: 'collapsible',
          label: 'Dynamic Components',
          icon: 'grid',
          children: [
            {
              type: 'basic',
              label: 'Component Outlets',
              path: '/components/dynamic-components/component-outlets',
              icon: 'cloud',
            },
            {
              type: 'basic',
              label: 'View Container Ref',
              path: '/components/dynamic-components/view-container-ref',
              icon: 'package',
            },
          ],
        },
        {
          type: 'basic',
          label: 'Template Outlets',
          path: '/components/template-outlets',
          icon: 'layout',
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Dependency Injection',
      icon: 'git-merge',
      children: [
        {
          type: 'basic',
          label: 'Resolution Modifiers',
          path: '/dependency-injection/resolution-modifiers',
          icon: 'sliders',
        },
        {
          type: 'basic',
          label: 'Dependency Providers',
          path: '/dependency-injection/dependency-providers',
          icon: 'database',
        },
        {
          type: 'basic',
          label: 'Injection Tokens',
          path: '/dependency-injection/injection-tokens',
          icon: 'key',
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Forms',
      icon: 'file-text',
      children: [
        {
          type: 'basic',
          label: 'Reactive Forms',
          path: '/forms/reactive',
          icon: 'edit-3',
        },
        {
          type: 'collapsible',
          label: 'Advanced Forms',
          icon: 'sliders',
          children: [
            {
              type: 'basic',
              label: 'Dynamic Forms',
              path: '/forms/dynamic',
              icon: 'repeat',
            },
            {
              type: 'basic',
              label: 'Form Validation',
              path: '/forms/validation',
              icon: 'check-circle',
            },
          ],
        },
      ],
    },
  ]);

  readonly navigationItems = this._navigationItems.asReadonly();
}
