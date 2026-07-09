export type ApiUsageHourlyPoint = {
  filter_name: string;
  provider: string;
  hour: string;
  calls: number;
};

export type ApiUsageHourlyParams = {
  filter?: string;
  since: string;
  until: string;
};

export type AdjustApiBudgetBody = {
  filter_name: string;
  delta: number;
};

/**
 * Known filter names listed in the backend docs.
 * The actual UI list is built from the response so new filters appear automatically,
 * but this constant is used for the manual budget-adjust select.
 */
export const KNOWN_FILTER_NAMES = [
  "ahrefs_check",
  "whois_monitoring",
  "nameservers",
  "spam_blacklist",
  "aftermarket_auction",
  "dynadot_auction",
] as const;

export type KnownFilterName = (typeof KNOWN_FILTER_NAMES)[number];

export const WHOIS_PROVIDERS = ["whoxy", "whoisxmlapi"] as const;

export type WhoisProvider = (typeof WHOIS_PROVIDERS)[number];
