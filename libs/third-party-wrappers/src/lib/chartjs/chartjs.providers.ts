import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  PLATFORM_ID,
  provideEnvironmentInitializer,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ChartJsConfig, ChartJsPlugin } from './chartjs.types';
import { CHART_JS_CONFIG } from './chartjs.tokens';

export function provideChartJs(config: ChartJsConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: CHART_JS_CONFIG, useValue: config },
    provideEnvironmentInitializer(() => {
      const platformId = inject(PLATFORM_ID);
      const injectedConfig = inject(CHART_JS_CONFIG);

      return () => {
        if (isPlatformBrowser(platformId)) {
          // Access Chart from global scope
          const windowWithChart = window as unknown as {
            Chart?: unknown;
          };

          if (typeof windowWithChart.Chart === 'undefined') {
            console.warn('Chart.js not found. Make sure it is loaded.');
            return;
          }

          if (injectedConfig.setup) {
            injectedConfig.setup(windowWithChart.Chart);
          } else {
            setupDefaultChartJs(windowWithChart.Chart, injectedConfig);
          }
        }
      };
    }),
  ]);
}

function setupDefaultChartJs(chart: unknown, config: ChartJsConfig) {
  if (!isChartJs(chart)) return;

  // Register plugins
  if (config.plugins?.length) {
    config.plugins.forEach(plugin => {
      if (chart.registerPlugin && typeof chart.registerPlugin === 'function') {
        chart.registerPlugin(plugin);
      }
    });
  }

  // Register chart types
  if (config.registerables?.length) {
    config.registerables.forEach(registerable => {
      if (chart.register && typeof chart.register === 'function') {
        chart.register(registerable);
      }
    });
  }

  // Set global options
  if (config.globalOptions && chart.defaults) {
    chart.defaults = {
      ...chart.defaults,
      ...config.globalOptions,
    };
  }
}

function isChartJs(obj: unknown): obj is {
  register?: (item: unknown) => void;
  registerPlugin?: (plugin: ChartJsPlugin) => void;
  defaults?: Record<string, unknown>;
} {
  return !!obj && typeof obj === 'object';
}
