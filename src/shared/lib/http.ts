import { env } from '@/shared/lib/env';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type JsonPrimitive = boolean | number | string | null;
type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

type RequestOptions = {
  method?: HttpMethod;
  body?: JsonValue;
  signal?: AbortSignal;
  headers?: HeadersInit;
};

export async function http<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const baseUrl = env.NEXT_PUBLIC_API_BASE_URL ?? window.location.origin;
  const url = new URL(path, baseUrl);

  const response = await fetch(url, {
    method: options.method ?? 'GET',
    body: options.body ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while requesting ${url.pathname}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
