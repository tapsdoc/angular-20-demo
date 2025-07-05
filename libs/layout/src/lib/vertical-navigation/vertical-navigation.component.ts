import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LayoutNavigationService } from '../layout.navigation';
import { LayoutMobileMenuService } from '../layout.mobile-menu.service';
import { MatIcon } from '@angular/material/icon';
import { MatAnchor, MatButton } from '@angular/material/button';

@Component({
  selector: 'app-vertical-navigation',
  imports: [RouterLink, MatIcon, MatAnchor, MatButton],
  templateUrl: './vertical-navigation.component.html',
  styleUrl: './vertical-navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerticalNavigationComponent {
  protected readonly navigationService = inject(LayoutNavigationService);
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);
  private readonly expandedItems = signal<string[]>([]);

  protected isExpanded = computed(() => {
    return (label: string) => this.expandedItems().includes(label);
  });

  protected toggleExpanded(label: string): void {
    const currentExpanded = this.expandedItems();
    if (currentExpanded.includes(label)) {
      this.expandedItems.set(currentExpanded.filter(item => item !== label));
    } else {
      this.expandedItems.set([...currentExpanded, label]);
    }
  }
}
