import type { TagsResponse } from "@/api/tags/types.ts";
import { apiRequest } from "@/lib/api/client";
import { API } from "@/lib/api/config";

export type ReferenceCategory = { code: string; name: string };
export type CampaignInterval = { seconds: number; name: string };

export type ReferenceData = {
  categories: ReferenceCategory[];
  age_ratings: string[];
  install_button_loaders: string[];
  browser_bar_colors: string[];
  campaign_intervals: CampaignInterval[];
  default_timezone: string;
};

export type TimezoneItem = { code: string; name: string };

export type TimezonesResponse = {
  timezones: TimezoneItem[];
  default: string;
};

export async function getReference(): Promise<ReferenceData> {
  return apiRequest<ReferenceData>(API.reference, {});
}

export async function getTimezones(): Promise<TimezonesResponse> {
  return apiRequest<TimezonesResponse>(API.timezones, {});
}

export async function getTags(signal?: AbortSignal): Promise<TagsResponse> {
  return apiRequest<TagsResponse>(API.tags, { signal });
}
