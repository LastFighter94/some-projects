import * as React from "react";
import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { setPwaStatus, validatePwa, type PwaStatus } from "@/api/pwas";
import { toastError } from "@/lib/toast";
import { usePwasStore } from "@/store/use-pwas-store";

export function usePwaStatusToggle(pwaId: number) {
  const router = useRouter();
  const refetchList = usePwasStore((s) => s.fetch);
  const [statusLoading, setStatusLoading] = React.useState(false);

  const setStatus = React.useCallback(
    async (active: boolean) => {
      const status: PwaStatus = active ? "active" : "disabled";
      setStatusLoading(true);
      try {
        if (active) {
          const validation = await validatePwa(pwaId);
          if (!validation.ready) {
            toast.error(validation.reason || "PWA не готова к активации");
            return false;
          }
        }

        await setPwaStatus(pwaId, status);
        await router.invalidate();
        refetchList().catch(() => {});
        toast.success(active ? "PWA активирована" : "PWA отключена");
        return true;
      } catch (err) {
        toastError(err, "Не удалось изменить статус");
        return false;
      } finally {
        setStatusLoading(false);
      }
    },
    [pwaId, router, refetchList],
  );

  return { setStatus, statusLoading };
}
