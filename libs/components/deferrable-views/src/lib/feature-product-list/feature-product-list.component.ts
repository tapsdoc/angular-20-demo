import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ApiService } from '@app/core/api';
import { Product } from '../deferrable-views.types';
import { ProductCardComponent, ProductCardSkeletonComponent } from '@app/shared/ui/product';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { HttpResourceRef } from '@angular/common/http';

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent, MatPaginator, ProductCardSkeletonComponent],
  templateUrl: './feature-product-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureProductListComponent {
  readonly productsResource: HttpResourceRef<Product[] | undefined>;
  readonly pageSize = signal<number>(6);
  readonly pageIndex = signal<number>(0);
  readonly products = computed(() => {
    if (!this.productsResource.hasValue()) return [];
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();
    return this.productsResource.value().slice(start, end);
  });
  readonly totalProducts = computed(() => {
    if (!this.productsResource.hasValue()) return 0;
    return this.productsResource.value().length;
  });

  constructor() {
    const apiService = inject(ApiService);
    this.productsResource = apiService.getResource(`/products`);
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
