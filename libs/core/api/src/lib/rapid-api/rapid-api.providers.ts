import { RapidApiConfig } from './rapid-api.types';
import { RAPID_API_CONFIG } from './rapid-api.tokens';
import { RapidApiService } from './rapid-api.service';

export function provideRapidApi(config: RapidApiConfig) {
  return [
    {
      provide: RAPID_API_CONFIG,
      useValue: config,
    },
    RapidApiService,
  ];
}
