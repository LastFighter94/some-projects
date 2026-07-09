import { assertSuccess } from "@/shared/api/assert-success";
import { http } from "@/shared/api/http";

export type BlacklistImportResponse = {
  created: number;
  updated: number;
  skipped: number;
  total: number;
  errors: string[];
  domains: string[];
};

export async function uploadBlacklistFile(file: File) {
  const form = new FormData();
  form.append("file", file);

  const { data } = await http.post("/api/v1/domains/blacklist/import/file", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return assertSuccess(data) as BlacklistImportResponse;
}

export async function importBlacklistDomains(domains: string[]) {
  const { data } = await http.post("/api/v1/domains/blacklist/import", {
    domains,
  });

  return assertSuccess(data) as BlacklistImportResponse;
}
