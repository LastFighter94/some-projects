/**
 * Общая обёртка ответов API: success + data | error.
 * Используется во всех эндпоинтах бэкенда.
 */

export type ApiSuccessEnvelope<T> = {
  success: true;
  data: T;
};

export type ApiErrorEnvelope = {
  success: false;
  error: string;
};

export type ApiEnvelope<T> = ApiSuccessEnvelope<T> | ApiErrorEnvelope;
