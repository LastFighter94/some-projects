import type { CampaignStatus } from "@/api/campaigns.ts";
import type { PwaStatus } from "@/api/pwas.ts";

export type DashboardTableRowType = {
  id: string | number;

  name: string;

  /** Status rendered as a badge ("active"/"draft") or plain text ("planned"). */
  status?: PwaStatus | CampaignStatus;

  /** Overrides the default status label. */
  label?: string;

  /** Plain right-aligned value, e.g. "4 820 / 98%". Takes precedence over status. */
  value?: string;
};
