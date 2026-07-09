import * as React from "react";
import { toast } from "sonner";
import { deletePwa, getPwas, restorePwa } from "@/api/pwas";
import { ApiException } from "@/lib/api/types";
import { toastError } from "@/lib/toast";
import { usePwasStore } from "@/store/use-pwas-store";
import { usePwaTrashStore } from "@/store/use-pwa-trash-store";

export function usePwaTrash() {
  const items = usePwaTrashStore((s) => s.items);
  const total = usePwaTrashStore((s) => s.total);
  const page = usePwaTrashStore((s) => s.page);
  const perPage = usePwaTrashStore((s) => s.perPage);
  const loading = usePwaTrashStore((s) => s.loading);
  const error = usePwaTrashStore((s) => s.error);
  const filters = usePwaTrashStore((s) => s.filters);
  const fetchTrash = usePwaTrashStore((s) => s.fetch);
  const setFilters = usePwaTrashStore((s) => s.setFilters);
  const setPage = usePwaTrashStore((s) => s.setPage);
  const setPerPage = usePwaTrashStore((s) => s.setPerPage);
  const refetchMain = usePwasStore((s) => s.fetch);

  const [badgeTotal, setBadgeTotal] = React.useState(0);
  const [mutationError, setMutationError] = React.useState<string | null>(null);

  const fetchBadgeTotal = React.useCallback(async () => {
    try {
      const res = await getPwas({ page: 1, per_page: 1, deleted: true });
      setBadgeTotal(res.total);
    } catch (err) {
      toastError(err, "Не удалось загрузить количество в корзине");
    }
  }, []);

  React.useEffect(() => {
    // fetchBadgeTotal is async — setBadgeTotal fires in a Promise callback,
    // not synchronously, so there is no cascading-render risk.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBadgeTotal();
  }, [fetchBadgeTotal]);

  const moveToTrash = React.useCallback(
    async (id: number) => {
      setMutationError(null);
      try {
        await deletePwa(id);
        toast.success("PWA удалена");
        refetchMain().catch((err) =>
          toastError(err, "Не удалось обновить список PWA"),
        );
        fetchTrash().catch((err) =>
          toastError(err, "Не удалось обновить корзину"),
        );
        fetchBadgeTotal();
      } catch (err) {
        toastError(err, "Не удалось удалить PWA");
        setMutationError("Не удалось удалить PWA");
      }
    },
    [refetchMain, fetchTrash, fetchBadgeTotal],
  );

  const restore = React.useCallback(
    async (id: number) => {
      setMutationError(null);
      try {
        await restorePwa(id);
        toast.success("PWA восстановлена");
        await fetchTrash();
        refetchMain().catch((err) =>
          toastError(err, "Не удалось обновить список PWA"),
        );
        fetchBadgeTotal();
      } catch (err) {
        const isConflict =
          err instanceof ApiException && err.error.kind === "conflict";
        const msg = isConflict
          ? "Домен этого PWA уже занят — освободите его и попробуйте снова"
          : "Не удалось восстановить PWA";
        toastError(err, msg);
        setMutationError(msg);
      }
    },
    [refetchMain, fetchTrash, fetchBadgeTotal],
  );

  const clearError = React.useCallback(() => {
    setMutationError(null);
  }, []);

  return {
    items,
    total,
    badgeTotal,
    page,
    perPage,
    loading,
    error,
    mutationError,
    filters,
    setFilters,
    setPage,
    setPerPage,
    fetchTrash,
    fetchBadgeTotal,
    moveToTrash,
    restore,
    clearError,
  };
}
