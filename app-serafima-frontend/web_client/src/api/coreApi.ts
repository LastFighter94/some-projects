import { getOrWaitAccessToken } from './auth';

export const domainUrl = process.env.BASE_URL ?? `${window.location.origin}/`;

export const baseURL = `${domainUrl}api/v1`;

export class ApiError extends Error {
  constructor(
    public message: string,
    public code?: number,
    public errorCode?: string,
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.errorCode = errorCode;
  }
}

export function buildURL(
  apiUrl: string,
  queryParams?: Record<string, string | number | undefined | boolean>,
) {
  // const apiUrlWithoutSlash = apiUrl.replace(/^\/+|\/+$/g, '');
  const apiUrlWithoutSlash = apiUrl.replace(/^\/+/g, '');
  const url = new URL(`${baseURL}/${apiUrlWithoutSlash}`);

  if (!queryParams) {
    return url;
  }

  const search = new URLSearchParams();
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value?.toString()) {
      search.append(key, value?.toString());
    }
  });

  url.search = search.toString();
  return url;
}

// Общий обработчик ошибок
async function handleErrorResponse(response: Response, url: URL) {
  const errorData = await response.json().catch(() => ({}));

  if (errorData.detail && typeof errorData.detail === 'string') {
    const errorCode = (errorData.error_code as string) || '';
    return new ApiError(errorData.detail, response.status, errorCode);
  }

  return new Error(`Error fetching ${url}: ${response.statusText}`);
}

// Базовый запрос с авторизацией
// eslint-disable-next-line no-undef
async function fetchWithAuth(url: URL, options: RequestInit = {}) {
  const accessToken = await getOrWaitAccessToken();

  const headers = accessToken
    ? { ...options.headers, Authorization: `Bearer ${accessToken}` }
    : options.headers;

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    throw await handleErrorResponse(response, url);
  }

  return response;
}

// Основная fetch-функция
export async function baseFetch(
  fullURL: URL,
  // eslint-disable-next-line no-undef
  options: RequestInit = {},
  noJson = false,
) {
  const response = await fetchWithAuth(fullURL, options);
  return noJson ? response : response.json();
}

// Void-версия
// eslint-disable-next-line no-undef
export async function baseFetchVoid(fullURL: URL, options: RequestInit = {}) {
  await fetchWithAuth(fullURL, options);
}
