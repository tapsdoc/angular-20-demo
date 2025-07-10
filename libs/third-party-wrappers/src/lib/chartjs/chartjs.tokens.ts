import { InjectionToken } from '@angular/core';
import { ChartJSConfig, ChartLibraryProvider, LemonadeJSConfig } from './lemonade/lemonade.types';

export const CHARTJS_PROVIDER = new InjectionToken<ChartLibraryProvider>('CHARTJS_PROVIDER');
export const LEMONADEJS_PROVIDER = new InjectionToken<ChartLibraryProvider>('LEMONADEJS_PROVIDER');

export const CHARTJS_CONFIG = new InjectionToken<ChartJSConfig>('CHARTJS_CONFIG');
export const LEMONADEJS_CONFIG = new InjectionToken<LemonadeJSConfig>('LEMONADEJS_CONFIG');

export const CHART_PROVIDERS_MAP = new InjectionToken<Map<string, ChartLibraryProvider>>(
  'CHART_PROVIDERS_MAP',
);
