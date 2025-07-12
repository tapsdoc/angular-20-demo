import {
  HttpClient,
  HttpHeaders,
  HttpParams,
  httpResource,
  HttpResponse,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { CacheHeader, CacheHeaderConfig } from './api.types';
import { API_URL } from './api.tokens';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);

  private get headers(): HttpHeaders {
    return new HttpHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' });
  }

  public get<T>(
    url: string,
    params: HttpParams = new HttpParams(),
    cacheHeaders?: CacheHeaderConfig,
  ): Observable<T> {
    let headers = this.headers;
    if (cacheHeaders) {
      for (const key in cacheHeaders) {
        headers = headers.set(key, cacheHeaders[key as CacheHeader]);
      }
    }
    return this.http.get<T>(`${this.apiUrl}${url}`, { headers, params });
  }

  public getResource<T>(
    url: string,
    params: HttpParams = new HttpParams(),
    cacheHeaders?: CacheHeaderConfig,
  ) {
    let headers = this.headers;
    if (cacheHeaders) {
      for (const key in cacheHeaders) {
        headers = headers.set(key, cacheHeaders[key as CacheHeader]);
      }
    }

    return httpResource<T>(() => ({
      url: `${this.apiUrl}${url}`,
      method: 'GET',
      headers,
      params,
      reportProgress: true,
      transferCache: true,
      keepalive: true,
      mode: 'cors',
      redirect: 'error',
      priority: 'high',
      cache: 'force-cache',
      credentials: 'include',
    }));
  }

  public getFile(
    ext: string,
    url: string,
    params: HttpParams = new HttpParams(),
  ): Observable<void> {
    return this.http
      .get(`${this.apiUrl}${url}`, {
        headers: this.headers,
        params,
        responseType: 'blob',
        observe: 'response',
      })
      .pipe(map(response => this.handleFileDownload(response, ext)));
  }

  public getFileWithPost(url: string, ext: string, data: unknown): Observable<void> {
    return this.http
      .post<Blob>(`${this.apiUrl}${url}`, JSON.stringify(data), {
        headers: this.headers,
        responseType: 'blob' as 'json',
        observe: 'response',
      })
      .pipe(map(response => this.handleFileDownload(response, ext)));
  }

  public post<T, D>(url: string, data?: D): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}${url}`, JSON.stringify(data), {
      headers: this.headers,
    });
  }

  public postWithQueryParams<T, D>(url: string, data: D, params: HttpParams): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}${url}`, JSON.stringify(data), {
      headers: this.headers,
      params,
    });
  }

  public postFormData<T>(url: string, data: FormData): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}${url}`, data);
  }

  public put<T, D>(url: string, data: D): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}${url}`, JSON.stringify(data), {
      headers: this.headers,
    });
  }

  public patch<T, D>(url: string, data: D): Observable<T> {
    return this.http.patch<T>(`${this.apiUrl}${url}`, JSON.stringify(data), {
      headers: this.headers,
    });
  }

  public delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(`${this.apiUrl}${url}`, { headers: this.headers });
  }

  private handleFileDownload(response: HttpResponse<Blob>, ext: string): void {
    const data: Blob = response.body as Blob;
    const contentDisposition =
      response.headers.get('Content-Disposition') ?? response.headers.get('content-disposition');
    let filename = `${new Date().toISOString()}.${ext}`;

    if (contentDisposition) {
      const matches = /filename="?([^"]+)"?/.exec(contentDisposition);
      if (matches?.[1]) filename = matches[1];
    }

    const url = window.URL.createObjectURL(data);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
}
