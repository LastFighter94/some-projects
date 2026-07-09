// https://wiki.yandex.ru/fabrika-dannyx-fabrinka/universalnye-servisy/servis-autentifikacii---avtorizacii/d/
import { buildURL, ApiError } from 'src/api/coreApi';
import { jwtDecode } from 'jwt-decode';
import { IAuthTokens } from './models';

const BASE_AUTH_URL = 'https://INK-Serafima-alerts-test.irkoil.local';

// ACCESS / REFRESH TOKEN
export function getAccessToken() {
  return localStorage.getItem('accessToken');
}

export function getRefreshToken() {
  return localStorage.getItem('refreshToken');
}

export function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}

export function redirectToLogin() {
  window.location.href = '/#/login';
  window.location.reload();
}

export function getAuthorizeUrl(to = ''): URL {
  const url = new URL(`${BASE_AUTH_URL}/v1/authorize`);
  const search = new URLSearchParams();
  search.append('redirect_uri', to || `${window.location.origin}/#/login`);
  url.search = search.toString();
  return url;
}

export function isTokenExpired(
  accessToken?: string | null,
  bufferSeconds = 60,
) {
  const token = accessToken || getAccessToken();
  if (!token) return true;

  const decodedToken = jwtDecode(token);
  const currentTime = Date.now() / 1000 + bufferSeconds;

  if (!decodedToken?.exp) return true;

  return decodedToken?.exp && decodedToken.exp < currentTime;
}

async function receiveTokens(
  data:
    | { grant_type: 'code'; code: string }
    | { grant_type: 'token'; refresh_token: string },
): Promise<IAuthTokens | null> {
  const fullURL = buildURL('/auth/token/');

  const response = await fetch(fullURL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...data,
    }),
  });

  if (response.status === 200) {
    const content = await response.json();

    localStorage.setItem('accessToken', content.access_token);
    localStorage.setItem('refreshToken', content.refresh_token);

    const tokens: IAuthTokens = {
      accessToken: content.access_token,
      refreshToken: content.refresh_token,
    };
    return tokens;
  }

  if (!response.ok) {
    const errorData = await response.json();
    const errorCode = (errorData.error_code as string) ?? '';
    throw new ApiError(errorData.detail, response.status, errorCode);
  }

  clearTokens();
  return null;
}

export async function logout(): Promise<void> {
  const url = new URL(`${BASE_AUTH_URL}/v1/logout`);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      refresh_token: getRefreshToken(),
    }),
  });

  if (response.status === 200) {
    clearTokens();
  }
}

export async function receiveTokensByCode(
  code: string,
): Promise<IAuthTokens | null> {
  return await receiveTokens({
    grant_type: 'code',
    code,
  });
}

export async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken() ?? '';

  if (!refreshToken) {
    throw new ApiError(
      "Failed to refresh access token (don't have refresh token)",
      401,
    );
  }

  const response = await receiveTokens({
    grant_type: 'token',
    refresh_token: refreshToken,
  });

  if (!response) {
    return null;
  }

  localStorage.setItem('accessToken', response.accessToken);
  localStorage.setItem('refreshToken', response.refreshToken);

  return response?.accessToken ?? null;
}

export function getTokenData() {
  const accessToken = getAccessToken();
  if (!accessToken) return null;

  return jwtDecode(accessToken);
}

let refreshPromise: Promise<string | null> | null = null;

export async function getOrWaitAccessToken(): Promise<string | null> {
  const accessToken = getAccessToken();

  if (accessToken && !isTokenExpired(accessToken)) {
    return accessToken;
  }

  // Если токен обновляется в данный момент, возвращаем текущий промис
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    try {
      const newAccessToken = await refreshAccessToken();
      refreshPromise = null;
      return newAccessToken;
    } catch (error) {
      clearTokens();
      console.error('Failed to refresh token:', error);
      refreshPromise = null;
      return null;
    }
  })();

  return refreshPromise;
}
