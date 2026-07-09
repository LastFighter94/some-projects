import { toast } from "sonner";
import { ApiException } from "@/lib/api/types";

// Skip 401 — handled by the auth refresh+retry cycle; user either gets a new
// token transparently or is redirected to /login. No toast needed either way.
export function toastError(err: unknown, fallback: string) {
  if (err instanceof ApiException && err.status === 401) return;
  toast.error(
    err instanceof ApiException && err.error.message
      ? err.error.message
      : fallback,
  );
}
