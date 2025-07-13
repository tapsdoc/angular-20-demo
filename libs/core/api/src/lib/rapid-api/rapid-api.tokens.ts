import { InjectionToken } from '@angular/core';
import { RapidApiConfig } from './rapid-api.types';

export const RAPID_API_CONFIG = new InjectionToken<RapidApiConfig>('RAPID_API_CONFIG');
