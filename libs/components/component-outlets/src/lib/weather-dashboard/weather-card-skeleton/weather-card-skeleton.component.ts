import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-weather-card-skeleton',
  template: `
    <div
      class="bg-card mx-auto max-w-md overflow-hidden rounded-xl border shadow-xl dark:border-gray-800"
    >
      <div class="p-8">
        <div class="flex items-center justify-between">
          <div class="h-8 w-32 animate-pulse rounded bg-gray-300 dark:bg-gray-700"></div>
          <div class="inline-flex items-center gap-x-2">
            <div class="h-6 w-16 animate-pulse rounded bg-gray-300 dark:bg-gray-700"></div>
            <div class="h-8 w-8 animate-pulse rounded-full bg-gray-300 dark:bg-gray-700"></div>
          </div>
        </div>
        <div class="my-8 text-center">
          <div class="flex items-center justify-center">
            <div
              class="mr-4 h-24 w-24 animate-pulse rounded-full bg-gray-300 dark:bg-gray-700"
            ></div>
            <div class="h-16 w-24 animate-pulse rounded bg-gray-300 dark:bg-gray-700"></div>
          </div>
          <div
            class="mx-auto mt-2 h-6 w-32 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
          ></div>
        </div>
        <div class="grid grid-cols-4 gap-4 text-center text-sm">
          <div>
            <div class="mx-auto h-6 w-6 animate-pulse rounded bg-gray-300 dark:bg-gray-700"></div>
            <div
              class="mx-auto mt-1 h-5 w-12 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
            <div
              class="mx-auto mt-1 h-4 w-16 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
          </div>
          <div>
            <div class="mx-auto h-6 w-6 animate-pulse rounded bg-gray-300 dark:bg-gray-700"></div>
            <div
              class="mx-auto mt-1 h-5 w-12 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
            <div
              class="mx-auto mt-1 h-4 w-16 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
          </div>
          <div>
            <div class="mx-auto h-6 w-6 animate-pulse rounded bg-gray-300 dark:bg-gray-700"></div>
            <div
              class="mx-auto mt-1 h-5 w-12 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
            <div
              class="mx-auto mt-1 h-4 w-16 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
          </div>
          <div>
            <div class="mx-auto h-6 w-6 animate-pulse rounded bg-gray-300 dark:bg-gray-700"></div>
            <div
              class="mx-auto mt-1 h-5 w-12 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
            <div
              class="mx-auto mt-1 h-4 w-16 animate-pulse rounded bg-gray-300 dark:bg-gray-700"
            ></div>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeatherCardSkeletonComponent {}
