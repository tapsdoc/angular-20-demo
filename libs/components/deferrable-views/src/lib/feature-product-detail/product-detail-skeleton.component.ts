import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-product-detail-skeleton',
  standalone: true,
  imports: [MatIcon],
  template: `
    <div class="flex w-full flex-col md:flex-row">
      <div class="px-4 md:flex-1">
        <div
          class="mb-4 flex h-96 w-full animate-pulse items-center justify-center rounded-lg bg-gray-300 dark:bg-gray-700 md:h-[60vh]"
        >
          <mat-icon class="h-16 w-16" svgIcon="feather:image"></mat-icon>
          <span class="sr-only">Loading...</span>
        </div>
      </div>
      <div class="px-4 md:flex-1">
        <div class="mb-2 h-6 w-32 animate-pulse bg-gray-300 dark:bg-gray-700"></div>
        <div class="my-2 h-10 w-full animate-pulse bg-gray-300 dark:bg-gray-700"></div>
        <div class="mb-4 h-8 w-24 animate-pulse bg-gray-300 dark:bg-gray-700"></div>
        <div class="mb-4 flex items-center">
          <div class="h-6 w-16 animate-pulse bg-gray-300 dark:bg-gray-700"></div>
          <div class="ml-2 h-4 w-32 animate-pulse bg-gray-300 dark:bg-gray-700"></div>
        </div>
        <div class="mb-6 h-24 w-full animate-pulse bg-gray-300 dark:bg-gray-700"></div>
        <div class="h-12 w-full animate-pulse bg-gray-300 dark:bg-gray-700"></div>
      </div>
    </div>
  `,
})
export class ProductDetailSkeletonComponent {}
