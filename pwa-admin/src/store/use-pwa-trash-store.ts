import { createListStore } from "@/lib/create-list-store";
import { getPwas, type Pwa, type PwaStatus } from "@/api/pwas";

type PwaTrashFilters = {
  status: PwaStatus | "all";
  q: string;
  tag: string;
  sort?: "name" | "created_at" | "status";
  order: "asc" | "desc";
};

export const usePwaTrashStore = createListStore<Pwa, PwaTrashFilters>({
  fetchFn: async ({ page, per_page, signal, status, q, tag, sort, order }) => {
    const res = await getPwas(
      {
        page,
        per_page,
        deleted: true,
        q: q || undefined,
        tag: tag || undefined,
        status: status === "all" ? undefined : status,
        sort,
        order,
      },
      signal,
    );
    const items = res.pwas.map((pwa) => ({
      ...pwa,
      tags: pwa.tags ?? [],
    }));
    return { items, total: res.total };
  },
  initialFilters: {
    status: "all",
    q: "",
    tag: "",
    order: "asc",
  },
});
