import { ApiError } from '@/app/api';

export function getErrorMessage<T extends Error | ApiError | unknown>(
  nameFn: string,
  e: T,
) {
  const error = e as ApiError;
  let errorMessage = '';

  errorMessage = error?.toString() || `no error in fn ${nameFn}`;

  // @ts-ignore
  if (error?.stack) {
    errorMessage = `${errorMessage}\n${error?.stack?.toString() || ''}`;
  }

  return errorMessage;
}