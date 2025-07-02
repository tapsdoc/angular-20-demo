import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LayoutNavigationService } from '../layout.navigation';
import { NavItem } from '../layout.types';
import { LayoutMobileMenuService } from '../layout.mobile-menu.service';

@Component({
  selector: 'app-vertical-navigation',
  imports: [RouterLink],
  templateUrl: './vertical-navigation.component.html',
  styleUrl: './vertical-navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerticalNavigationComponent {
  // Inject the navigation service
  protected readonly navigationService = inject(LayoutNavigationService);

  // Inject the mobile menu service
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);

  // State for expanded collapsible items
  private readonly expandedItems = signal<string[]>([]);

  // Computed function to check if an item is expanded
  protected isExpanded = computed(() => {
    return (label: string) => this.expandedItems().includes(label);
  });

  // Toggle expanded state of a collapsible item
  protected toggleExpanded(label: string): void {
    const currentExpanded = this.expandedItems();
    if (currentExpanded.includes(label)) {
      this.expandedItems.set(currentExpanded.filter(item => item !== label));
    } else {
      this.expandedItems.set([...currentExpanded, label]);
    }
  }

  // Track function for @for loop
  protected trackByFn(index: number, item: NavItem): string {
    return item.label || `item-${index}`;
  }
}
