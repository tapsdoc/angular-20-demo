import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { VerticalNavigationComponent } from './vertical-navigation/vertical-navigation.component';
import { HorizontalNavigationComponent } from './horizontal-navigation/horizontal-navigation.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './footer/footer.component';
import { LayoutNavigationService } from './layout.navigation';
import { LayoutMobileMenuService } from './layout.mobile-menu.service';

@Component({
  selector: 'lib-layout',
  imports: [
    VerticalNavigationComponent,
    HorizontalNavigationComponent,
    RouterOutlet,
    FooterComponent,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {
  // Inject the navigation service
  protected readonly navigationService = inject(LayoutNavigationService);

  // Inject the mobile menu service
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);
}
