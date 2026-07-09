import { http } from "@/shared/api/http";
import { assertSuccess, type ApiEnvelope } from "@/shared/api";

import type { DomainsUploadInnerResponse, DomainsUploadResponse, UploadReport } from "./types";

export type UploadDomainsArgs = {
  batch?: File[];
  linked_domains?: File[];
};

const EMPTY_REPORT: UploadReport = {
  total_processed: 0,
  new: 0,
  updated: 0,
  duplicate_no_changes: 0,
  domains: [],
};

function isApiEnvelope(input: unknown): input is ApiEnvelope<DomainsUploadInnerResponse> {
  return typeof input === "object" && input !== null && "success" in input;
}

function normalizeUploadResponse(input: unknown): DomainsUploadResponse {
  const payload = isApiEnvelope(input)
    ? assertSuccess(input as ApiEnvelope<DomainsUploadInnerResponse>)
    : (input as DomainsUploadInnerResponse);

  const stats = payload.stats ?? {
    batch_file: 0,
    linked_files: 0,
    files_count: 0,
    new_domains: payload.report?.new ?? 0,
    updated: payload.report?.updated ?? 0,
  };

  if (payload.upload_id == null) {
    throw new Error("Upload response is missing upload_id");
  }
  const processingMode = payload.processing_mode ?? "sync";
  const uploadStatus = payload.upload_status ?? "completed";

  return {
    success: true,
    upload_id: payload.upload_id,
    processing_mode: processingMode,
    upload_status: uploadStatus,
    message: payload.message ?? "Files uploaded, domains processed.",
    stats,
    domain_ids: payload.domain_ids ?? [],
    report: payload.report ?? EMPTY_REPORT,
    progress: payload.progress,
  };
}

export async function uploadDomains(args: UploadDomainsArgs): Promise<DomainsUploadResponse> {
  const batch = args.batch ?? [];
  const linked = args.linked_domains ?? [];

  const form = new FormData();
  batch.forEach((f) => form.append("batch", f));
  linked.forEach((f) => form.append("linked_domains", f));

  const { data } = await http.post("/api/v1/domain-uploads", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return normalizeUploadResponse(data);
}
