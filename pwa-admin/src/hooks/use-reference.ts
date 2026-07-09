import { useState, useEffect } from "react";
import { getReference } from "@/api/reference";
import type { ReferenceData } from "@/api/reference";

let cache: ReferenceData | null = null;
let pending: Promise<ReferenceData> | null = null;

function fetchReference(): Promise<ReferenceData> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = getReference()
      .then((res) => {
        cache = res;
        return cache;
      })
      .catch((err) => {
        pending = null;
        throw err;
      });
  }
  return pending;
}

export function useReference() {
  const [data, setData] = useState<ReferenceData | null>(cache);
  const [loading, setLoading] = useState(cache === null);

  useEffect(() => {
    if (cache) return;
    fetchReference()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}
