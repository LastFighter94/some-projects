import { apiRequest } from "@/lib/api/client";
import { API, MOCK_MODE } from "@/lib/api/config";
import type { ListEnvelope } from "@/lib/api/types";

// ─── Types ───────────────────────────────────────────────────────────────────

export type DomainSource = "own_cf" | "purchased";
export type DomainStatus = "pending_ns" | "active" | "error" | "disabled";

export type Domain = {
  id: number;
  team_id: number;
  name: string;
  source: DomainSource;
  cf_account_id: number | null;
  cf_zone_id: string | null;
  ns_servers: string[];
  status: DomainStatus;
  registrar_account_id: number | null;
  registrar_order_id: string | null;
  pwa_id: number | null;
  last_checked_at: string | null;
  error_reason: string;
  created_at: string;
  updated_at: string;
};

export type DomainListParams = {
  status?: DomainStatus;
  source?: DomainSource;
  q?: string;
  free?: boolean;
  sort?: "id" | "name" | "created_at" | "status";
  order?: "asc" | "desc";
  page?: number;
  per_page?: number;
};

export type DomainCounts = {
  total: number;
  active: number;
  pending_ns: number;
  error: number;
  disabled: number;
  free: number;
};

export type DomainListResponse = ListEnvelope<"domains", Domain> & {
  counts?: DomainCounts;
};

export type DomainSearchResult = {
  domain: string;
  available: boolean;
  price_cents: number;
  currency: string;
};

export type CloudflareAccount = {
  id: number;
  team_id: number;
  provider: "cloudflare";
  label: string;
  status: "active" | "disabled";
  last_verified_at: string | null;
  created_at: string;
  updated_at: string;
};

// ─── Input types ─────────────────────────────────────────────────────────────

export type CreateOwnDomainInput = {
  name: string;
  cf_account_id?: number;
};

export type CreateSubdomainInput = {
  prefix: string;
  base_domain_id: number;
};

export type SearchDomainInput = {
  name: string;
};

export type BuyDomainInput = {
  name: string;
  cf_account_id?: number;
  period_years?: number;
};

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_DOMAINS: Domain[] = [
  {
    id: 1,
    team_id: 1,
    name: "hotcasino.com",
    source: "own_cf",
    cf_account_id: 1,
    cf_zone_id: "zone_abc123",
    ns_servers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
    status: "active",
    registrar_account_id: null,
    registrar_order_id: null,
    pwa_id: null,
    last_checked_at: "2026-05-01T10:00:00Z",
    error_reason: "",
    created_at: "2026-04-01T10:00:00Z",
    updated_at: "2026-05-01T10:00:00Z",
  },
  {
    id: 2,
    team_id: 1,
    name: "luckycasino.com",
    source: "own_cf",
    cf_account_id: 1,
    cf_zone_id: "zone_def456",
    ns_servers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
    status: "active",
    registrar_account_id: null,
    registrar_order_id: null,
    pwa_id: null,
    last_checked_at: "2026-05-10T12:00:00Z",
    error_reason: "",
    created_at: "2026-04-10T10:00:00Z",
    updated_at: "2026-05-10T12:00:00Z",
  },
  {
    id: 3,
    team_id: 1,
    name: "royalfis.pics",
    source: "purchased",
    cf_account_id: 1,
    cf_zone_id: "zone_ghi789",
    ns_servers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
    status: "active",
    registrar_account_id: 1,
    registrar_order_id: "order_001",
    pwa_id: 2,
    last_checked_at: "2026-05-15T08:00:00Z",
    error_reason: "",
    created_at: "2026-03-01T10:00:00Z",
    updated_at: "2026-05-15T08:00:00Z",
  },
];

const MOCK_CF_ACCOUNTS: CloudflareAccount[] = [
  {
    id: 1,
    team_id: 1,
    provider: "cloudflare",
    label: "System",
    status: "active",
    last_verified_at: "2026-05-01T10:00:00Z",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-05-01T10:00:00Z",
  },
];

// ─── API functions ────────────────────────────────────────────────────────────

export async function getDomains(
  params?: DomainListParams,
  signal?: AbortSignal,
): Promise<DomainListResponse> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 100));
    let result = [...MOCK_DOMAINS];
    if (params?.status)
      result = result.filter((d) => d.status === params.status);
    if (params?.free) result = result.filter((d) => d.pwa_id === null);
    if (params?.q) result = result.filter((d) => d.name.includes(params.q!));
    const counts: DomainCounts = {
      total: MOCK_DOMAINS.length,
      active: MOCK_DOMAINS.filter((d) => d.status === "active").length,
      pending_ns: MOCK_DOMAINS.filter((d) => d.status === "pending_ns").length,
      error: MOCK_DOMAINS.filter((d) => d.status === "error").length,
      disabled: MOCK_DOMAINS.filter((d) => d.status === "disabled").length,
      free: MOCK_DOMAINS.filter((d) => d.pwa_id === null).length,
    };
    const page = params?.page ?? 1;
    const per_page = params?.per_page ?? 20;
    const sliced = result.slice((page - 1) * per_page, page * per_page);
    return { domains: sliced, total: result.length, page, per_page, counts };
  }
  return apiRequest<DomainListResponse>(API.domains, {
    params: params as Record<
      string,
      string | number | boolean | null | undefined
    >,
    signal,
  });
}

export async function getDomain(id: number): Promise<Domain> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 80));
    const domain = MOCK_DOMAINS.find((d) => d.id === id);
    if (!domain) throw new Error("Domain not found");
    return domain;
  }
  return apiRequest<Domain>(API.domain(id), {});
}

export async function createOwnDomain(
  input: CreateOwnDomainInput,
): Promise<Domain> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 300));
    const domain: Domain = {
      id: Math.max(...MOCK_DOMAINS.map((d) => d.id)) + 1,
      team_id: 1,
      name: input.name,
      source: "own_cf",
      cf_account_id: input.cf_account_id ?? 1,
      cf_zone_id: null,
      ns_servers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
      status: "pending_ns",
      registrar_account_id: null,
      registrar_order_id: null,
      pwa_id: null,
      last_checked_at: null,
      error_reason: "",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    MOCK_DOMAINS.push(domain);
    return domain;
  }
  return apiRequest<Domain>(API.domainOwn, {
    method: "POST",
    body: input,
  });
}

export async function createSubdomain(
  input: CreateSubdomainInput,
): Promise<Domain> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 300));
    const base = MOCK_DOMAINS.find((d) => d.id === input.base_domain_id);
    const domain: Domain = {
      id: Math.max(...MOCK_DOMAINS.map((d) => d.id)) + 1,
      team_id: 1,
      name: `${input.prefix}.${base?.name ?? "example.com"}`,
      source: "own_cf",
      cf_account_id: base?.cf_account_id ?? 1,
      cf_zone_id: null,
      ns_servers: [],
      status: "active",
      registrar_account_id: null,
      registrar_order_id: null,
      pwa_id: null,
      last_checked_at: null,
      error_reason: "",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    MOCK_DOMAINS.push(domain);
    return domain;
  }
  return apiRequest<Domain>(API.domainSubdomain, {
    method: "POST",
    body: input,
  });
}

export async function searchDomains(
  input: SearchDomainInput,
): Promise<{ results: DomainSearchResult[] }> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 600));
    const zones = [".com", ".io", ".net", ".org", ".co"];
    return {
      results: zones.map((zone, i) => ({
        domain: `${input.name.toLowerCase()}${zone}`,
        available: i % 2 === 0,
        price_cents: 500 + i * 100,
        currency: "USD",
      })),
    };
  }
  return apiRequest<{ results: DomainSearchResult[] }>(API.domainSearch, {
    method: "POST",
    body: input,
  });
}

export async function buyDomain(input: BuyDomainInput): Promise<Domain> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 500));
    const domain: Domain = {
      id: Math.max(...MOCK_DOMAINS.map((d) => d.id)) + 1,
      team_id: 1,
      name: input.name,
      source: "purchased",
      cf_account_id: input.cf_account_id ?? 1,
      cf_zone_id: "zone_new",
      ns_servers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
      status: "active",
      registrar_account_id: 1,
      registrar_order_id: "order_new",
      pwa_id: null,
      last_checked_at: new Date().toISOString(),
      error_reason: "",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    MOCK_DOMAINS.push(domain);
    return domain;
  }
  return apiRequest<Domain>(API.domainBuy, {
    method: "POST",
    body: input,
  });
}

export async function recheckDomain(id: number): Promise<Domain> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 400));
    const domain = MOCK_DOMAINS.find((d) => d.id === id);
    if (!domain) throw new Error("Domain not found");
    domain.status = "active";
    domain.last_checked_at = new Date().toISOString();
    return { ...domain };
  }
  return apiRequest<Domain>(API.domainRecheck(id), {
    method: "POST",
  });
}

export async function getCloudflareAccounts(): Promise<{
  accounts: CloudflareAccount[];
}> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 80));
    return { accounts: MOCK_CF_ACCOUNTS };
  }
  return apiRequest<{ accounts: CloudflareAccount[] }>(API.integrations, {
    params: { provider: "cloudflare" },
  });
}
