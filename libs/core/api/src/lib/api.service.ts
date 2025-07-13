import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AbstractApiService } from './abstract-api.service';
import { API_URL } from './api.tokens';

@Injectable({ providedIn: 'root' })
export class ApiService extends AbstractApiService {
  private readonly apiUrl = inject(API_URL);
  
  constructor() {
    super(inject(HttpClient));
  }

  get headers(): HttpHeaders {
    return new HttpHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' });
  }

  protected getBaseUrl(): string {
    return this.apiUrl;
  }
}
