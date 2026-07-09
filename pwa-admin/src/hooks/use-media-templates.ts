import * as React from "react";
import { getMediaTemplates, type MediaTemplate } from "@/api/media-templates";

type State = {
  templates: MediaTemplate[];
  loading: boolean;
  error: string | null;
};

export function useMediaTemplates() {
  const fetchIdRef = React.useRef(0);
  const [state, setState] = React.useState<State>({
    templates: [],
    loading: false,
    error: null,
  });

  const fetch = React.useCallback(async (signal?: AbortSignal) => {
    const id = ++fetchIdRef.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await getMediaTemplates(signal);
      if (id !== fetchIdRef.current) return;
      setState({
        templates: data.media_templates,
        loading: false,
        error: null,
      });
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      if (id !== fetchIdRef.current) return;
      setState((s) => ({
        ...s,
        loading: false,
        error: "Не удалось загрузить шаблоны",
      }));
    }
  }, []);

  return { ...state, fetch };
}
