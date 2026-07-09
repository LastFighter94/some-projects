import type { Campaign } from "@/api/campaigns.ts";
import type { DashboardTableRowType } from "@/components/dashboard/table/types.ts";

export const EMPTY_CAMPAIGN_ITEM: Campaign = {
  id: 0,
  team_id: 0,
  name: "",
  type: "oneshot",
  status: "draft",
  title: "",
  body: "",
  click_url: null,
  icon_mode: "pwa",
  icon_url: null,
  countries: null,
  tags: null,
  run_at: null,
  timezone: null,
  interval_seconds: null,
  next_run_at: null,
  sent_count: 0,
  opened_count: 0,
  failed_count: 0,
  gone_count: 0,
  created_at: "",
  updated_at: "",
  pwa_ids: null,
};

function deliveryRate(campaign: Campaign): number {
  const total =
    campaign.sent_count + campaign.failed_count + campaign.gone_count;
  if (total === 0) return 0;
  return Math.round((campaign.sent_count / total) * 100);
}

function getCampaignRowExtra(data: Campaign): Partial<DashboardTableRowType> {
  switch (data.status) {
    case "draft":
      return { status: data.status };
    case "scheduled":
      return { status: data.status };
    case "canceled":
      return { value: "Отменена" };
    default:
      /** Для всех остальных статусов показываем количество отправок и процент */
      return {
        value: `${data.sent_count.toLocaleString("ru-RU")} / ${deliveryRate(data)}%`,
      };
  }
}

export function createCampaignItemModel(data: Campaign) {
  return {
    row: {
      id: data.id,
      name: data.name,
      ...getCampaignRowExtra(data),
    } as DashboardTableRowType,
  };
}

export type CampaignItemModel = ReturnType<typeof createCampaignItemModel>;

export const EMPTY_CAMPAIGN_ITEM_MODEL =
  createCampaignItemModel(EMPTY_CAMPAIGN_ITEM);
