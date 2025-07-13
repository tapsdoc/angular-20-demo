import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LayoutNavigationService } from '../layout.navigation';
import { LayoutMobileMenuService } from '../layout.mobile-menu.service';
import { MatIcon } from '@angular/material/icon';
import { MatAnchor, MatButton } from '@angular/material/button';
import { filter } from 'rxjs/operators';
import { NgTemplateOutlet } from '@angular/common';
import { NavItem } from '../layout.types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-vertical-navigation',
  imports: [RouterLink, RouterLinkActive, MatIcon, MatAnchor, MatButton, NgTemplateOutlet],
  templateUrl: './vertical-navigation.component.html',
  styleUrl: './vertical-navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerticalNavigationComponent implements OnInit {
  protected readonly navigationService = inject(LayoutNavigationService);
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);
  private readonly router = inject(Router);
  private readonly expandedItems = signal<string[]>([]);

  protected isExpanded = computed(() => {
    return (label: string) => this.expandedItems().includes(label);
  });

  constructor() {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.expandCollapsibleWithActiveChildren());
  }

  ngOnInit(): void {
    this.expandCollapsibleWithActiveChildren();
  }

  protected toggleExpanded(label: string): void {
    const currentExpanded = this.expandedItems();
    if (currentExpanded.includes(label)) {
      this.expandedItems.set(currentExpanded.filter(item => item !== label));
    } else {
      this.expandedItems.set([...currentExpanded, label]);
    }
  }

  protected isRouteActive(path: string, exactMatch = false): boolean {
    if (!path) return false;
    return this.router.isActive(path, {
      paths: exactMatch ? 'exact' : 'subset',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    });
  }

  private expandCollapsibleWithActiveChildren(): void {
    const expandedLabels: string[] = [];
    const checkItems = (items: NavItem[]): void => {
      items.forEach(item => {
        // Check collapsible items
        if (item.type === 'collapsible' && item.children && item.children.length > 0) {
          const hasActiveChild = item.children.some(child => {
            if (child.path && this.isRouteActive(child.path, child.exactMatch || false)) {
              return true;
            }

            if (
              (child.type === 'collapsible' || child.type === 'group') &&
              child.children &&
              child.children.length > 0
            ) {
              const hasActiveNestedChild = this.checkForActiveChildren(child.children);
              if (hasActiveNestedChild) {
                if (child.type === 'collapsible') {
                  expandedLabels.push(child.label as string);
                }
                return true;
              }
            }

            return false;
          });

          if (hasActiveChild) {
            expandedLabels.push(item.label as string);
          }
        }

        // Check group items
        if (item.type === 'group' && item.children && item.children.length > 0) {
          item.children.forEach(child => {
            if (child.type === 'collapsible' && child.children && child.children.length > 0) {
              const hasActiveNestedChild = this.checkForActiveChildren(child.children);
              if (hasActiveNestedChild) {
                expandedLabels.push(child.label as string);
              }
            }
          });
        }
      });
    };

    checkItems(this.navigationService.navigationItems());
    this.expandedItems.set(expandedLabels);
  }

  private checkForActiveChildren(items: NavItem[]): boolean {
    for (const item of items) {
      if (item.path && this.isRouteActive(item.path, item.exactMatch || false)) {
        return true;
      }

      if (
        (item.type === 'collapsible' || item.type === 'group') &&
        item.children &&
        item.children.length > 0
      ) {
        const hasActiveChild = this.checkForActiveChildren(item.children);
        if (hasActiveChild) {
          return true;
        }
      }
    }

    return false;
  }
}
