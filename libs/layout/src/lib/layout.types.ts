import { IsActiveMatchOptions, Params, QueryParamsHandling } from '@angular/router';

export type NavItemType = 'basic' | 'aside' | 'collapsible' | 'divider' | 'group' | 'spacer';

export interface NavItem {
  id?: string;
  type: NavItemType;
  label?: string;
  subtitle?: string;
  path?: string;
  icon?: string;
  children?: NavItem[];
  fragment?: string;
  preserveFragment?: boolean;
  queryParams?: Params | null;
  queryParamsHandling?: QueryParamsHandling | null;
  externalLink?: boolean;
  target?: '_blank' | '_self' | '_parent' | '_top';
  exactMatch?: boolean;
  active?: boolean;
  isActiveMatchOptions?: IsActiveMatchOptions;
  hidden?: (item: NavItem) => boolean;
  disabled?: boolean;
  tooltip?: string;
}
