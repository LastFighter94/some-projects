import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bulkImportProxies } from "@/entities/proxy/model/proxy.api";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";

function formatInvalidItem(item: unknown): string {
  if (typeof item === "string") return item;
  if (item != null && typeof item === "object") {
    try {
      return JSON.stringify(item);
    } catch {
      return String(item);
    }
  }
  return String(item);
}

export function useBulkImportProxiesMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ text }: { text: string }) => {
      const proxies = text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      return bulkImportProxies({ proxies });
    },
    onSuccess: async (r) => {
      await qc.invalidateQueries({ queryKey: ["proxies"] });

      const stats = [
        `Added: ${r.created}`,
        `duplicates skipped: ${r.skipped_duplicates}`,
        `invalid: ${r.invalid}`,
      ].join(", ");

      const invalidLines =
        Array.isArray(r.invalid_items) && r.invalid_items.length > 0
          ? `\n\nInvalid:\n${r.invalid_items
              .slice(0, 20)
              .map((item) => formatInvalidItem(item))
              .join("\n")}`
          : "";

      const hasIssues = r.invalid > 0 || (r.invalid_items?.length ?? 0) > 0;

      useNotifyStore.getState().show({
        type: hasIssues ? "error" : "success",
        title: hasIssues ? "Import completed with issues" : "Import complete",
        message: `${stats}.${invalidLines}`,
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Import failed",
        message: getErrorMessage(e),
      });
    },
  });
}
