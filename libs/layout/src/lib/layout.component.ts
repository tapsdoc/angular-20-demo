import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { VerticalNavigationComponent } from './vertical-navigation/vertical-navigation.component';
import { HorizontalNavigationComponent } from './horizontal-navigation/horizontal-navigation.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './footer/footer.component';
import { LayoutMobileMenuService } from './layout.mobile-menu.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  imports: [
    VerticalNavigationComponent,
    HorizontalNavigationComponent,
    RouterOutlet,
    FooterComponent,
    CommonModule,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);
}
