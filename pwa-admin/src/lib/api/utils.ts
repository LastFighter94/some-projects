import { ApiException } from "@/lib/api/types.ts";
import type { ApiCallParams } from "@/lib/api/types.ts";
import { noop, noopAsync } from "@/lib/utils/noop.ts";
import { toast } from "sonner";

const apiUtils = {
  /** Call api, with handling errors and display them (if needed) */
  call: async (func: () => Promise<void>, params: ApiCallParams = {}) => {
    const {
      successText = "",
      errorText = "Не удалось отправить запрос",
      withAlertError = false,
      finalFunc = noopAsync,
      onError,
      setIsLoading = noop,
      setError = noop,
    } = params;
    setError(null);
    setIsLoading(true);

    try {
      await func();

      if (successText) toast.success(successText);
    } catch (e) {
      /** Не показываем ошибку если запрос был прерван намеренно */
      if (e instanceof DOMException && e.name === "AbortError") {
        return;
      }

      const err = e as ApiException;
      setIsLoading(false);
      console.error(e);
      const errorMessage: string =
        errorText || err?.error?.message || "Неизвестная ошибка";

      setError(errorMessage);
      if (onError) return onError(errorMessage);

      if (withAlertError && errorMessage) {
        toast.error(errorMessage);
      }
    } finally {
      try {
        setIsLoading(false);
        await finalFunc();
      } catch {
        // ignore
      }
    }
  },
};

export default apiUtils;
