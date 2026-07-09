import { createListStore } from "@/lib/create-list-store";
import { getPixels, type Pixel } from "@/api/pixels";

type PixelFilters = {
  q: string;
};

export const usePixelsStore = createListStore<Pixel, PixelFilters>({
  fetchFn: async ({ page, per_page, signal, q }) => {
    const res = await getPixels({ page, per_page, q: q || undefined }, signal);
    return { items: res.pixels, total: res.total };
  },
  initialFilters: { q: "" },
});