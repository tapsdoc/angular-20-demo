export type NavItemType = 'basic' | 'aside' | 'collapsible' | 'divider' | 'group' | 'spacer';

export interface NavItem {
  type: NavItemType;
  label?: string;
  path?: string;
  icon?: string;
  children?: NavItem[];
}
