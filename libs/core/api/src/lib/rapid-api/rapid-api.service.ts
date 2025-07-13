import { HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api.service';
import { RAPID_API_CONFIG } from './rapid-api.tokens';

@Injectable({ providedIn: 'root' })
export class RapidApiService extends ApiService {
  private readonly config = inject(RAPID_API_CONFIG);

  override get headers(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'x-rapidapi-host': this.config.apiHost,
      'x-rapidapi-key': this.config.apiKey,
    });
  }

  protected override getBaseUrl(): string {
    return `https://${this.config.apiHost}`;
  }
}
