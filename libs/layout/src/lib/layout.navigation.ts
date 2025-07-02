import { Injectable, signal } from '@angular/core';
import { NavItem } from './layout.types';

@Injectable({
  providedIn: 'root'
})
export class LayoutNavigationService {
  private readonly _navigationItems = signal<NavItem[]>([
    {
      type: 'basic',
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'dashboard'
    },
    {
      type: 'group',
      label: 'Applications',
      children: [
        {
          type: 'basic',
          label: 'Calendar',
          path: '/apps/calendar',
          icon: 'calendar_month'
        },
        {
          type: 'basic',
          label: 'Contacts',
          path: '/apps/contacts',
          icon: 'contacts'
        },
        {
          type: 'basic',
          label: 'Email',
          path: '/apps/email',
          icon: 'email'
        }
      ]
    },
    {
      type: 'divider'
    },
    {
      type: 'collapsible',
      label: 'User Interface',
      icon: 'web',
      children: [
        {
          type: 'basic',
          label: 'Typography',
          path: '/ui/typography',
          icon: 'text_fields'
        },
        {
          type: 'basic',
          label: 'Colors',
          path: '/ui/colors',
          icon: 'palette'
        },
        {
          type: 'basic',
          label: 'Icons',
          path: '/ui/icons',
          icon: 'emoji_symbols'
        }
      ]
    },
    {
      type: 'spacer'
    },
    {
      type: 'aside',
      label: 'Documentation',
      path: '/docs',
      icon: 'description'
    }
  ]);

  // Expose the navigation items as a readonly signal
  readonly navigationItems = this._navigationItems.asReadonly();
}
