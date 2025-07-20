import {
  HttpClient,
  HttpHeaders,
  HttpParams,
  httpResource,
  HttpResourceRef,
  HttpResponse,
} from '@angular/common/http';
import { CacheHeader, CacheHeaderConfig } from './api.types';
import { map, Observable } from 'rxjs';
import { Signal } from '@angular/core';

export abstract class AbstractApiService {
  protected constructor(protected readonly http: HttpClient) {}

  abstract get headers(): HttpHeaders;

  get<T>(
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
    return this.http.get<T>(`${this.getBaseUrl()}${url}`, { headers, params });
  }

  getResource<T>(
    url: string,
    params?: Signal<HttpParams>,
    cacheHeaders?: CacheHeaderConfig,
  ): HttpResourceRef<T | undefined> {
    let headers = this.headers;
    if (cacheHeaders) {
      for (const key in cacheHeaders) {
        headers = headers.set(key, cacheHeaders[key as CacheHeader]);
      }
    }

    return httpResource<T>(() => ({
      url: `${this.getBaseUrl()}${url}`,
      method: 'GET',
      headers,
      params: params ? params() : undefined,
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

  getFile(ext: string, url: string, params: HttpParams = new HttpParams()): Observable<void> {
    return this.http
      .get(`${this.getBaseUrl()}${url}`, {
        headers: this.headers,
        params,
        responseType: 'blob',
        observe: 'response',
      })
      .pipe(map(response => this.handleFileDownload(response, ext)));
  }

  getFileWithPost(url: string, ext: string, data: unknown): Observable<void> {
    return this.http
      .post<Blob>(`${this.getBaseUrl()}${url}`, JSON.stringify(data), {
        headers: this.headers,
        responseType: 'blob' as 'json',
        observe: 'response',
      })
      .pipe(map(response => this.handleFileDownload(response, ext)));
  }

  post<T, D>(url: string, data?: D): Observable<T> {
    return this.http.post<T>(`${this.getBaseUrl()}${url}`, JSON.stringify(data), {
      headers: this.headers,
    });
  }

  postWithQueryParams<T, D>(url: string, data: D, params: HttpParams): Observable<T> {
    return this.http.post<T>(`${this.getBaseUrl()}${url}`, JSON.stringify(data), {
      headers: this.headers,
      params,
    });
  }

  postFormData<T>(url: string, data: FormData): Observable<T> {
    return this.http.post<T>(`${this.getBaseUrl()}${url}`, data);
  }

  put<T, D>(url: string, data: D): Observable<T> {
    return this.http.put<T>(`${this.getBaseUrl()}${url}`, JSON.stringify(data), {
      headers: this.headers,
    });
  }

  patch<T, D>(url: string, data: D): Observable<T> {
    return this.http.patch<T>(`${this.getBaseUrl()}${url}`, JSON.stringify(data), {
      headers: this.headers,
    });
  }

  delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(`${this.getBaseUrl()}${url}`, { headers: this.headers });
  }

  handleFileDownload(response: HttpResponse<Blob>, ext: string): void {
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

  protected abstract getBaseUrl(): string;
}
