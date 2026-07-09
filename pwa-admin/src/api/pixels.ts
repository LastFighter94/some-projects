import { apiRequest } from "@/lib/api/client";
import { API } from "@/lib/api/config";
import type { ListEnvelope } from "@/lib/api/types";

// ─── Types ───────────────────────────────────────────────────────────────────

export type Pixel = {
  id: number;
  pixel_id: string;
  alias: string | null;
  note: string | null;
  enabled: boolean;
};

export type PixelListParams = {
  q?: string;
  page?: number;
  per_page?: number;
};

export type PixelListResponse = ListEnvelope<"pixels", Pixel>;

export type CreatePixelInput = {
  pixel_id: string;
  access_token: string;
  pwa_id?: number;
  alias?: string;
  note?: string;
  enabled?: boolean;
};

export type UpdatePixelInput = {
  pixel_id?: string;
  pwa_id?: number;
  alias?: string;
  note?: string;
  enabled?: boolean;
};

// ─── API functions ────────────────────────────────────────────────────────────

export async function getPixels(
  params?: PixelListParams,
  signal?: AbortSignal,
): Promise<PixelListResponse> {
  return apiRequest<PixelListResponse>(API.pixels, {
    params: params as Record<string, string | number | undefined>,
    signal,
  });
}

export async function createPixel(input: CreatePixelInput): Promise<Pixel> {
  return apiRequest<Pixel>(API.pixels, {
    method: "POST",
    body: input,
  });
}

export async function updatePixel(
  id: number,
  input: UpdatePixelInput,
): Promise<Pixel> {
  return apiRequest<Pixel>(API.pixel(id), {
    method: "PUT",
    body: input,
  });
}

export async function deletePixel(id: number): Promise<void> {
  await apiRequest<{ ok: boolean }>(API.pixel(id), {
    method: "DELETE",
  });
}
