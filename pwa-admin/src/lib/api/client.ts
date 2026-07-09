import { API_BASE_URL } from "./config";
import { API } from "./config";
import type { ApiError } from "./types";
import { ApiException } from "./types";

const AUTH_PUBLIC_PATHS: readonly string[] = [
  API.login,
  API.refresh,
  API.logout,
  API.forgotPassword,
  API.resetPassword,
];

function isPublicAuthPath(path: string): boolean {
  return AUTH_PUBLIC_PATHS.includes(path);
}

/**
 * Нужен ли Bearer для запроса.
 * — `/api/admin/*` и любые не-auth пути: да.
 * — `/api/auth/*`: только приватные (например `/me`, `/password`); login/refresh/logout/forgot/reset — без токена.
 */
function shouldAttachAuthToken(path: string): boolean {
  const isAuthPath = path.startsWith("/api/auth/");
  if (!isAuthPath) return true;
  return !isPublicAuthPath(path);
}

type RequestOptions<TParams extends object = object> = Omit<
  RequestInit,
  "body" | "headers"
> & {
  params?: TParams;
  body?: unknown;
  headers?: Record<string, string>;
};

type AuthProvider = {
  getHeaders: () => Record<string, string>;
  refresh: () => Promise<boolean>;
};

let _authProvider: AuthProvider | null = null;

export function setAuthProvider(provider: AuthProvider): void {
  _authProvider = provider;
}

// Singleton refresh promise — ensures that concurrent 401s share one refresh call.
// Without this, N parallel requests would each call refresh(), the second call
// would receive auth.token_reuse, revoke the entire token family, and log the user out.
let _refreshPromise: Promise<boolean> | null = null;

function refreshOnce(): Promise<boolean> {
  if (!_authProvider) return Promise.resolve(false);
  if (_refreshPromise) return _refreshPromise;
  _refreshPromise = _authProvider.refresh().finally(() => {
    _refreshPromise = null;
  });
  return _refreshPromise;
}

function buildUrl(path: string, params?: object): string {
  const url = new URL(path, API_BASE_URL);

  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v != null && v !== "") {
        url.searchParams.set(k, String(v));
      }
    }
  }

  return url.toString();
}

async function _apiRequest<T, TParams extends object = object>(
  path: string,
  options: RequestOptions<TParams>,
  isRetry: boolean,
): Promise<T> {
  const { params, body, headers: extraHeaders, ...init } = options;
  const isFormData = body instanceof FormData;
  const attachAuthToken = shouldAttachAuthToken(path);

  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...extraHeaders,
  };

  if (attachAuthToken && _authProvider) {
    Object.assign(headers, _authProvider.getHeaders());
  }

  const res = await fetch(buildUrl(path, params), {
    ...init,
    headers,
    body: isFormData ? body : body != null ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    // On 401, attempt one token refresh then retry the original request.
    // Skip for auth paths and for the retry itself to prevent infinite loops.
    if (res.status === 401 && !isRetry && attachAuthToken && _authProvider) {
      const refreshed = await refreshOnce();
      if (refreshed) {
        // Auth headers are re-read from authProvider.getHeaders() on every call,
        // so the retry automatically picks up the new access token.
        return _apiRequest<T>(path, options, true);
      }
      // refreshOnce() already called clearTokens() — just throw the 401 below
    }

    let err: ApiError;
    try {
      err = await res.json();
    } catch {
      err = { kind: "internal", message: `HTTP ${res.status}` };
    }
    throw new ApiException(err, res.status);
  }

  return res.json() as Promise<T>;
}

export async function apiRequest<T, TParams extends object = object>(
  path: string,
  options: RequestOptions<TParams> = {},
): Promise<T> {
  return _apiRequest<T, TParams>(path, options, false);
}

export async function fetchAuthorized(
  url: string,
  signal?: AbortSignal,
): Promise<Response> {
  const fullUrl = url.startsWith("/")
    ? new URL(url, API_BASE_URL).toString()
    : url;
  const headers: Record<string, string> = _authProvider
    ? _authProvider.getHeaders()
    : {};
  return fetch(fullUrl, { headers, signal });
}
