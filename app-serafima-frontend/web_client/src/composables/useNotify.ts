import { useQuasar } from 'quasar';

export function useNotify() {
  const $q = useQuasar();

  function notifyError(error: unknown | Error, message: string, timeout = 0) {
    const msg =
      error instanceof Error && error.name === 'ApiError'
        ? error.message
        : message;

    $q.notify({
      message: msg,
      position: 'top',
      color: 'negative',
      textColor: 'white',
      icon: 'error',
      html: true,
      ...(timeout ? { timeout } : {}),
    });
  }

  function notifySuccess(message: string) {
    $q.notify({
      position: 'top',
      color: 'accent',
      textColor: 'white',
      icon: 'done',
      message,
    });
  }

  return { notifyError, notifySuccess };
}
