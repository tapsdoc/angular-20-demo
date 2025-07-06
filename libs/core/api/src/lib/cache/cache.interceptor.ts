import { HttpEvent, HttpHandlerFn, HttpRequest, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { CacheService } from './cache.service';

export const cacheInterceptor = (
  request: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {
  const cacheService = inject(CacheService);
  const invalidated = request.headers.get('Cache-Control') === 'no-cache';

  if (request.method !== 'GET' || invalidated) {
    if (invalidated) {
      cacheService.invalidate(request.urlWithParams);
    }
    return next(request);
  }

  const cachedResponse = cacheService.get(request.urlWithParams);
  if (cachedResponse) {
    return of(new HttpResponse({ body: cachedResponse }));
  }

  return next(request).pipe(
    tap(event => {
      if (event instanceof HttpResponse) {
        cacheService.set(request.urlWithParams, event.body);
      }
    }),
  );
};
