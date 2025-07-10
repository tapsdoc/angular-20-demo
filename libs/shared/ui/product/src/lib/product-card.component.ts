import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';
import { CurrencyPipe, NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { Product } from '@app/components/deferrable-views';
import { RouterLink } from '@angular/router';
import { MatChip, MatChipSet } from '@angular/material/chips';
import { MatIcon } from '@angular/material/icon';
import { RatingComponent } from '@app/third-party-wrappers';

@Component({
  selector: 'app-product',
  imports: [
    RouterLink,
    NgOptimizedImage,
    CurrencyPipe,
    MatChipSet,
    MatChip,
    TitleCasePipe,
    MatIcon,
    RatingComponent,
  ],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  product = input.required<Product>();
}
