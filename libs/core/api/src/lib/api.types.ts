export type CacheHeader = 'Cache-Control';

export type CacheHeaderConfig = Record<CacheHeader, string>;

export type HttpInvalidateGet<T> = { params: T };

export function isHttpInvalidateGet<T>(
  config: T | HttpInvalidateGet<T>,
): config is HttpInvalidateGet<T> {
  return config && typeof config === 'object' && 'params' in config;
}
