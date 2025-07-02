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
      label: 'Applications',
      children: [
        {
          type: 'basic',
          label: 'Calendar',
          path: '/apps/calendar',
          icon: 'calendar',
        },
        {
          type: 'basic',
          label: 'Contacts',
          path: '/apps/contacts',
          icon: 'users',
        },
        {
          type: 'basic',
          label: 'Email',
          path: '/apps/email',
          icon: 'mail',
        },
      ],
    },
    {
      type: 'divider',
    },
    {
      type: 'collapsible',
      label: 'User Interface',
      icon: 'globe',
      children: [
        {
          type: 'basic',
          label: 'Typography',
          path: '/ui/typography',
          icon: 'type',
        },
        {
          type: 'basic',
          label: 'Colors',
          path: '/ui/colors',
          icon: 'droplet',
        },
        {
          type: 'basic',
          label: 'Icons',
          path: '/ui/icons',
          icon: 'feather',
        },
      ],
    },
    {
      type: 'spacer',
    },
    {
      type: 'aside',
      label: 'Documentation',
      path: '/docs',
      icon: 'file-text',
    },
  ]);

  readonly navigationItems = this._navigationItems.asReadonly();
}
