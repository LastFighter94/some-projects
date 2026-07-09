import * as React from "react";
import { getPwas } from "@/api/pwas";
import type { Pwa } from "@/api/pwas";

type State = {
  pwas: Pwa[];
  loading: boolean;
  error: string | null;
};

export function usePwas() {
  const fetchIdRef = React.useRef(0);
  const [state, setState] = React.useState<State>({
    pwas: [],
    loading: false,
    error: null,
  });

  const fetch = React.useCallback(async (signal?: AbortSignal) => {
    const id = ++fetchIdRef.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await getPwas({ per_page: 100 }, signal);
      if (id !== fetchIdRef.current) return;
      setState({ pwas: data.pwas, loading: false, error: null });
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      if (id !== fetchIdRef.current) return;
      setState((s) => ({
        ...s,
        loading: false,
        error: "Не удалось загрузить PWA",
      }));
    }
  }, []);

  return { ...state, fetch };
}
