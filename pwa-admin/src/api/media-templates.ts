import { apiRequest } from "@/lib/api/client";
import { API } from "@/lib/api/config";

export type MediaTemplateScreenshot = {
  url: string;
  platform: string;
  sort_order: number;
};

export type MediaTemplate = {
  id: number;
  name: string;
  screenshots: MediaTemplateScreenshot[];
};

export type MediaTemplateListResponse = {
  media_templates: MediaTemplate[];
};

export async function getMediaTemplates(
  signal?: AbortSignal,
): Promise<MediaTemplateListResponse> {
  return apiRequest<MediaTemplateListResponse>(API.mediaTemplates, {
    signal,
  });
}
