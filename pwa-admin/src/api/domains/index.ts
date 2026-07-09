import { getDomains } from "@/api/domains.ts";
import type { DomainListParams } from "@/api/domains.ts";
import {
  createDomainsModel,
  type DomainsModel,
} from "./models/domains.model.ts";

/** Получить модели доменов */
export async function getDomainsModel(
  params?: DomainListParams,
  signal?: AbortSignal,
): Promise<DomainsModel> {
  const data = await getDomains(params, signal);

  return createDomainsModel(data);
}
