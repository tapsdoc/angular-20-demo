import { HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { retry } from 'rxjs/operators';

/**
 * Interceptor that retries HTTP requests when they fail.
 * By default, it will retry a request with a delay of 1000 ms between retries.
 *
 * @param request The HTTP request
 * @param next The next handler in the chain
 * @returns An Observable of the HTTP event
 */
export const retryInterceptor = (
  request: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {
  return next(request).pipe(
    retry({
      count: 1,
      delay: 1000,
    }),
  );
};
