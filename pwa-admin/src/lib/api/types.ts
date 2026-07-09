export type ApiErrorKind =
  | "validation"
  | "not_found"
  | "conflict"
  | "unauthorized"
  | "forbidden"
  | "rate_limited"
  | "internal"
  | "unavailable";

export type ApiError = {
  kind: ApiErrorKind;

  /** @example "auth.invalid_reset_code" */
  code?: string;

  /** @example "invalid or expired reset code" */
  message: string;
  details?: Record<string, string>;
};

export class ApiException extends Error {
  readonly error: ApiError;
  readonly status: number;

  constructor(error: ApiError, status: number) {
    super(error.message);
    this.name = "ApiException";
    this.error = error;
    this.status = status;
  }
}

export type ListEnvelope<K extends string, T> = Record<K, T[]> & {
  total: number;
  page: number;
  per_page: number;
};

/** Базовый интерфейс всех ответов API. */
export interface ApiResponse {
  ok?: boolean;
}

export interface ApiCallParams {
  /** Success notification text */
  successText?: string | boolean;

  /** Сообщение об ошибке */
  errorText?: string;

  /** Show error in alert */
  withAlertError?: boolean;

  finalFunc?: () => Promise<void>;

  /** For custom error handler, instead of notification */
  onError?: (error: string) => void;

  setIsLoading?: (isLoading: boolean) => void;

  setError?: (error: string | null) => void;
}

/** Default range ≈ last 30 days */
export interface ApiRangeParams {
  from?: string;
  to?: string;
}
