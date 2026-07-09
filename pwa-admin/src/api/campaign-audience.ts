import { apiRequest } from "@/lib/api/client";
import { API, MOCK_MODE } from "@/lib/api/config";
import { abortableDelay } from "@/lib/abortable-delay";

export type CampaignAudiencePlatform = "ios" | "android";

export type CampaignAudiencePreviewInput = {
  pwa_ids?: number[];
  pwa_tags?: string[];
  domain_ids?: number[];
  countries?: string[];
  platforms?: CampaignAudiencePlatform[];
};

export type CampaignAudienceBehaviorCounts = {
  impressions: number;
  clicks: number;
  closes: number;
  registrations: number;
  deposits: number;
};

export type CampaignAudiencePreviewResponse = {
  subscriber_count: number;
  pwa_count: number;
  country_count: number;
  behavior_counts: CampaignAudienceBehaviorCounts;
};

export function toAudienceChartData(
  preview: CampaignAudiencePreviewResponse,
): { label: string; value: number }[] {
  const { subscriber_count, behavior_counts } = preview;
  return [
    { label: "Всего", value: subscriber_count },
    { label: "Показов", value: behavior_counts.impressions },
    { label: "Кликов", value: behavior_counts.clicks },
    { label: "Закрытий", value: behavior_counts.closes },
    { label: "Регистр.", value: behavior_counts.registrations },
    { label: "Деп.", value: behavior_counts.deposits },
  ];
}

export async function previewCampaignAudience(
  params: CampaignAudiencePreviewInput,
  signal?: AbortSignal,
): Promise<CampaignAudiencePreviewResponse> {
  if (MOCK_MODE) {
    await abortableDelay(300, signal);
    const scale = Math.max(params.pwa_ids?.length ?? 1, 1);
    return {
      subscriber_count: 5_800 * scale,
      pwa_count: params.pwa_ids?.length ?? 2,
      country_count: params.countries?.length || 3,
      behavior_counts: {
        impressions: 8_500 * scale,
        clicks: 6_000 * scale,
        closes: 1_700 * scale,
        registrations: 3_900 * scale,
        deposits: 5_600 * scale,
      },
    };
  }

  return apiRequest<CampaignAudiencePreviewResponse>(
    API.campaignAudiencePreview,
    {
      method: "POST",
      body: params,
      signal,
    },
  );
}
