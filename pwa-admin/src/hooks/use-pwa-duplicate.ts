import * as React from "react";
import { duplicatePwa } from "@/api/pwas";
import { usePwasStore } from "@/store/use-pwas-store";

type DuplicateState = {
  loading: boolean;
  error: string | null;
};

export function usePwaDuplicate() {
  const refetch = usePwasStore((s) => s.fetch);

  const [state, setState] = React.useState<DuplicateState>({
    loading: false,
    error: null,
  });

  const duplicate = React.useCallback(
    async (id: number) => {
      setState({ loading: true, error: null });
      try {
        await duplicatePwa(id);
        refetch().catch(() => {});
        setState({ loading: false, error: null });
        return true;
      } catch {
        setState({ loading: false, error: "Не удалось скопировать PWA" });
        return false;
      }
    },
    [refetch],
  );

  const clearError = React.useCallback(() => {
    setState((s) => ({ ...s, error: null }));
  }, []);

  return { ...state, duplicate, clearError };
}
