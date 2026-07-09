import * as React from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { deletePwa, duplicatePwa, updatePwa } from "@/api/pwas";
import { toastError } from "@/lib/toast";
import { usePwasStore } from "@/store/use-pwas-store";
import { usePwaStatusToggle } from "@/hooks/use-pwa-status-toggle";

export function usePwaDetailActions(pwaId: number) {
  const router = useRouter();
  const navigate = useNavigate();
  const refetchList = usePwasStore((s) => s.fetch);
  const { setStatus, statusLoading } = usePwaStatusToggle(pwaId);

  const [tagsLoading, setTagsLoading] = React.useState(false);
  const [trashLoading, setTrashLoading] = React.useState(false);
  const [duplicateLoading, setDuplicateLoading] = React.useState(false);

  const invalidate = React.useCallback(() => router.invalidate(), [router]);

  const saveTags = React.useCallback(
    async (tags: string[]) => {
      setTagsLoading(true);
      try {
        await updatePwa(pwaId, { tags });
        await invalidate();
        toast.success("Теги обновлены");
        return true;
      } catch (err) {
        toastError(err, "Не удалось обновить теги");
        return false;
      } finally {
        setTagsLoading(false);
      }
    },
    [pwaId, invalidate],
  );

  const moveToTrash = React.useCallback(async () => {
    setTrashLoading(true);
    try {
      await deletePwa(pwaId);
      toast.success("PWA удалена");
      refetchList().catch((err) =>
        toastError(err, "Не удалось обновить список PWA"),
      );
      navigate({ to: "/pwa" });
      return true;
    } catch (err) {
      toastError(err, "Не удалось удалить PWA");
      return false;
    } finally {
      setTrashLoading(false);
    }
  }, [pwaId, navigate, refetchList]);

  const duplicate = React.useCallback(async () => {
    setDuplicateLoading(true);
    try {
      const result = await duplicatePwa(pwaId);
      toast.success("PWA скопирована");
      refetchList().catch((err) =>
        toastError(err, "Не удалось обновить список PWA"),
      );
      navigate({
        to: "/pwa/$pwaId",
        params: { pwaId: String(result.pwa.id) },
      });
      return true;
    } catch (err) {
      toastError(err, "Не удалось скопировать PWA");
      return false;
    } finally {
      setDuplicateLoading(false);
    }
  }, [pwaId, navigate, refetchList]);

  return {
    setStatus,
    saveTags,
    moveToTrash,
    duplicate,
    statusLoading,
    tagsLoading,
    trashLoading,
    duplicateLoading,
  };
}
