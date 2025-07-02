import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LayoutNavigationService } from '../layout.navigation';
import { LayoutMobileMenuService } from '../layout.mobile-menu.service';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-horizontal-navigation',
  imports: [RouterLink, MatIcon],
  templateUrl: './horizontal-navigation.component.html',
  styleUrl: './horizontal-navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HorizontalNavigationComponent {
  protected readonly navigationService = inject(LayoutNavigationService);
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);
}
