import { apiRequest } from "@/lib/api/client";
import { API, API_BASE_URL } from "@/lib/api/config";

export async function uploadFile(file: File): Promise<{ url: string }> {
  const formData = new FormData();
  formData.append("file", file);
  const result = await apiRequest<{ url: string }>(API.uploads, {
    method: "POST",
    body: formData,
  });
  // Resolve relative paths against the API base so <img> loads from the backend,
  // not the Vite dev server (which doesn't serve uploaded files).
  if (result.url.startsWith("/")) {
    return { url: new URL(result.url, API_BASE_URL).toString() };
  }
  return result;
}
