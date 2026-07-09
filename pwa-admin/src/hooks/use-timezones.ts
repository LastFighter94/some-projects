import { useState, useEffect } from "react";
import { getTimezones } from "@/api/reference";
import type { TimezoneItem } from "@/api/reference";

let cache: TimezoneItem[] | null = null;
let pending: Promise<TimezoneItem[]> | null = null;

function fetchTimezones(): Promise<TimezoneItem[]> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = getTimezones()
      .then((res) => {
        cache = res.timezones;
        return cache;
      })
      .catch((err) => {
        pending = null;
        throw err;
      });
  }
  return pending;
}

export function useTimezones() {
  const [timezones, setTimezones] = useState<TimezoneItem[]>(cache ?? []);
  const [loading, setLoading] = useState(cache === null);

  useEffect(() => {
    if (cache) return;
    fetchTimezones()
      .then(setTimezones)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { timezones, loading };
}
