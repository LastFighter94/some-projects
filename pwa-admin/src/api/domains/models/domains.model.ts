import type { DomainListResponse } from "@/api/domains.ts";
import type { SelectOption } from "@/lib/types/forms.ts";

export const EMPTY_DOMAINS: DomainListResponse = {
  counts: {
    total: 0,
    active: 0,
    pending_ns: 0,
    error: 0,
    disabled: 0,
    free: 0,
  },
  domains: [],
  page: 0,
  per_page: 0,
  total: 0,
} as DomainListResponse;

export function createDomainsModel(data: DomainListResponse) {
  return {
    options: data.domains.map((item) => ({
      value: `${item.id}`,
      label: item.name,
    })) as SelectOption[],
  };
}

export type DomainsModel = ReturnType<typeof createDomainsModel>;

export const EMPTY_DOMAINS_MODEL = createDomainsModel(EMPTY_DOMAINS);
