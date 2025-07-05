import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LayoutMobileMenuService } from '../layout.mobile-menu.service';
import { MatIcon } from '@angular/material/icon';
import { ThemeMode, ThemeService } from '../theme/theme.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-horizontal-navigation',
  imports: [MatIcon, MatMenuModule, MatIcon, MatTooltip, MatIconButton],
  templateUrl: './horizontal-navigation.component.html',
  styleUrl: './horizontal-navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HorizontalNavigationComponent {
  public themeService = inject(ThemeService);
  protected readonly mobileMenuService = inject(LayoutMobileMenuService);

  public setTheme(mode: ThemeMode): void {
    this.themeService.setThemeMode(mode);
  }

  public getThemeIcon(): string {
    const mode = this.themeService.themeMode();
    const isDark = this.themeService.isDarkMode();

    switch (mode) {
      case 'light':
        return 'sun';
      case 'dark':
        return 'moon';
      case 'system':
        return isDark ? 'moon' : 'sun';
      default:
        return 'settings';
    }
  }

  public getTooltipText(): string {
    const mode = this.themeService.themeMode();
    switch (mode) {
      case 'light':
        return 'Switch to dark theme';
      case 'dark':
        return 'Switch to system theme';
      case 'system':
        return 'Switch to light theme';
      default:
        return 'Change theme';
    }
  }
}
