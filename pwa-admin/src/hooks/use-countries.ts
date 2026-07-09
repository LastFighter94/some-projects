import { useState, useEffect } from "react";
import { getCountries } from "@/api/pwas";
import type { Country } from "@/api/pwas";

export type { Country };

let cache: Country[] | null = null;
let pending: Promise<Country[]> | null = null;

function fetchCountries(): Promise<Country[]> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = getCountries()
      .then((res) => {
        cache = res.countries;
        return cache;
      })
      .catch((err) => {
        pending = null;
        throw err;
      });
  }
  return pending;
}

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>(cache ?? []);
  const [loading, setLoading] = useState(cache === null);

  useEffect(() => {
    if (cache) return;
    fetchCountries()
      .then(setCountries)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { countries, loading };
}
