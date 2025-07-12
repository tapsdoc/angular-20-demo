import { Component, inject } from '@angular/core';
import { HttpResourceRef } from '@angular/common/http';
import { Product } from '../deferrable-views.types';
import { ApiService } from '@app/core/api';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ProductDetailSkeletonComponent } from './product-detail-skeleton.component';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-product-detail',
  imports: [NgOptimizedImage, ProductDetailSkeletonComponent, MatButton, CurrencyPipe],
  templateUrl: './feature-product-detail.component.html',
})
export class FeatureProductDetailComponent {
  readonly productsResource: HttpResourceRef<Product | undefined>;

  constructor() {
    const route = inject(ActivatedRoute);
    const productId = route.snapshot.paramMap.get('productId');
    const apiService = inject(ApiService);
    this.productsResource = apiService.getResource<Product>(`/products/${productId}`);
  }
}
