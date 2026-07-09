import { useState, useEffect } from "react";
import type { Domain } from "@/api/domains";
import { getDomains, getDomain } from "@/api/domains";

/**
 * Loads active free domains for step-1 selection.
 *
 * @param includeDomainId — id привязанного домена, если его нет в free-списке.
 *   Передавайте примитив `number | null | undefined`, не объект.
 */
export function useDomainList(includeDomainId?: number | null) {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);
  const pinnedDomainId = includeDomainId ?? null;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const res = await getDomains({ status: "active", free: true });
        let list = res.domains;

        if (
          pinnedDomainId != null &&
          !list.some((d) => d.id === pinnedDomainId)
        ) {
          try {
            const current = await getDomain(pinnedDomainId);
            list = [current, ...list];
          } catch {
            // Domain may have been removed; keep free list only.
          }
        }

        if (!cancelled) setDomains(list);
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [pinnedDomainId]);

  return { domains, loading };
}
