import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { ApiService } from '@app/core/api';
import { Product } from '../deferrable-views.types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProductCardComponent } from '@app/shared/ui/product';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent, MatPaginatorModule, MatIcon],
  templateUrl: './feature-product-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureProductListComponent implements OnInit {
  readonly products = signal<Product[]>([]);
  readonly pageSize = signal<number>(6);
  readonly pageIndex = signal<number>(0);

  readonly displayedProducts = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();
    return this.products().slice(start, end);
  });

  readonly totalProducts = computed(() => this.products().length);

  private readonly apiService = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.apiService
      .get<Product[]>('/products')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(products => this.products.set(products));
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
