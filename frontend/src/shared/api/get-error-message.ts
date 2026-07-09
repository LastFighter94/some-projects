import axios from "axios";

export function getErrorMessage(e: unknown): string {
  if (axios.isAxiosError(e)) {
    const data = e.response?.data as unknown;
    const api = data as { error?: string; message?: string } | null;

    if (api?.error && typeof api.error === "string") return api.error;
    if (api?.message && typeof api.message === "string") return api.message;

    if (e.response) return `HTTP ${e.response.status} ${e.response.statusText}`;
    if (e.message) return e.message;
  }

  if (e instanceof Error) return e.message;
  return "Unknown error";
}
