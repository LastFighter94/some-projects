import { getDomains } from "./upload.api";

export async function getDomainsTotal(): Promise<number> {
  const data = await getDomains({ limit: 1, offset: 0 });
  return data.total;
}
