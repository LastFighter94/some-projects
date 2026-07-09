import type { WhoisStatus } from "@/entities/domain/model/types";

const WHOIS_STATUS_LABELS: Partial<Record<WhoisStatus, string>> = {
  server_hold: "Server Hold",
  registered: "Registered",
  redemption_period: "Redemption",
  pending_delete: "Pending Delete",
  free: "No match",
  not_match: "No match",
  no_match: "No match",
};

export function formatWhoisStatus(value: string | null | undefined): string {
  if (value == null || value === "") return "—";
  return WHOIS_STATUS_LABELS[value as WhoisStatus] ?? value;
}
