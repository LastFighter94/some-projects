import axios, { type InternalAxiosRequestConfig } from "axios";
import { ApiError } from "./api-error";
import { readToken, useSessionStore } from "@/entities/auth/model/session.store";
import { useNotifyStore } from "@/shared/model/notify.store";

const SKIP_AUTH_REDIRECT_HEADER = "X-Skip-Auth-Redirect";
const SKIP_ERROR_TOAST_HEADER = "X-Skip-Error-Toast";
const LOGIN_PATH = "/api/v1/auth/login";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "",
  withCredentials: false,
});

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = readToken();
  if (token && config.headers) {
    config.headers.set?.("Authorization", `Bearer ${token}`);
  }
  return config;
});

function readHeader(config: InternalAxiosRequestConfig | undefined, name: string): string | null {
  const headers = config?.headers as
    | { get?: (k: string) => string | null | undefined }
    | Record<string, unknown>
    | undefined;
  if (!headers) return null;

  const fromGetter = (headers as { get?: (k: string) => string | null | undefined }).get;
  if (typeof fromGetter === "function") {
    const v = fromGetter.call(headers, name);
    if (v) return String(v);
  }

  const direct = (headers as Record<string, unknown>)[name];
  return direct ? String(direct) : null;
}

function shouldSkipAuthRedirect(config: InternalAxiosRequestConfig | undefined): boolean {
  if (!config) return false;
  if (config.url?.includes(LOGIN_PATH)) return true;
  return Boolean(readHeader(config, SKIP_AUTH_REDIRECT_HEADER));
}

function shouldSkipErrorToast(config: InternalAxiosRequestConfig | undefined): boolean {
  return Boolean(readHeader(config, SKIP_ERROR_TOAST_HEADER));
}

http.interceptors.response.use(
  (res) => {
    const data = res.data;

    if (data && typeof data === "object" && "success" in data) {
      if ((data as { success: unknown }).success === false) {
        throw new ApiError((data as { error?: string }).error || "Request failed", {
          status: res.status,
          payload: data,
        });
      }
    }

    return res;
  },
  (err) => {
    const status = err?.response?.status as number | undefined;
    const data = err?.response?.data;
    const message =
      (data as { error?: string } | undefined)?.error || err?.message || "Network / server error";

    const config = err?.config as InternalAxiosRequestConfig | undefined;
    const skipRedirect = shouldSkipAuthRedirect(config);

    if (status === 401 && !skipRedirect) {
      try {
        useSessionStore.getState().clear();
      } catch {
        // no-op
      }

      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        const currentPath = window.location.pathname + window.location.search;
        const next = encodeURIComponent(currentPath);
        window.location.assign(`/login?next=${next}`);
      }
    }

    if (status === 403 && !shouldSkipErrorToast(config)) {
      try {
        useNotifyStore.getState().show({
          type: "error",
          title: "Access denied",
          message: message || "You don't have permission to do this action",
        });
      } catch {
        // no-op
      }
    }

    throw new ApiError(message, { status, payload: data });
  },
);
