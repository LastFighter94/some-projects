import { useState, useEffect } from "react";
import { getLocales } from "@/api/pwas";
import type { Locale } from "@/api/pwas";

export type { Locale };

let cache: Locale[] | null = null;
let pending: Promise<Locale[]> | null = null;

function fetchLocales(): Promise<Locale[]> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = getLocales()
      .then((res) => {
        cache = res.locales;
        return cache;
      })
      .catch((err) => {
        pending = null;
        throw err;
      });
  }
  return pending;
}

export function useLocales() {
  const [locales, setLocales] = useState<Locale[]>(cache ?? []);
  const [loading, setLoading] = useState(cache === null);

  useEffect(() => {
    if (cache) return;
    fetchLocales()
      .then(setLocales)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { locales, loading };
}
