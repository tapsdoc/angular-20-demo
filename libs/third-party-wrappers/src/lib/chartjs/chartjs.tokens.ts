import { InjectionToken } from '@angular/core';
import { ChartJsConfig } from './chartjs.types';

export const CHART_JS_CONFIG = new InjectionToken<ChartJsConfig>('CHART_JS_CONFIG');
