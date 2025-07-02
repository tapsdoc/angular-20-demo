import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LayoutNavigationService } from '../layout.navigation';
import { NavItem } from '../layout.types';
import { LayoutMobileMenuService } from '../layout.mobile-menu.service';

@Component({
  selector: 'app-horizontal-navigation',
  imports: [RouterLink],
  templateUrl: './horizontal-navigation.component.html',
  styleUrl: './horizontal-navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HorizontalNavigationComponent {
  // Inject the navigation service
  protected readonly navigationService = inject(LayoutNavigationService);

  // Inject the mobile menu service
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);

  // Track function for @for loop
  protected trackByFn(index: number, item: NavItem): string {
    return item.label || `item-${index}`;
  }
}
