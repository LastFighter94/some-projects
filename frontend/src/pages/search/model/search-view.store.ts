import { create } from "zustand";
import type { DomainDetailsDataDto } from "@/entities/domain/model/types";

type SearchViewMode = "table" | "details";

type SearchViewState = {
  mode: SearchViewMode;
  selectedId: number | null;

  // данные деталей
  details: DomainDetailsDataDto | null;

  openDetails: (id: number) => void;
  backToTable: () => void;

  setDetails: (details: DomainDetailsDataDto | null) => void;
  clearSelection: () => void;
};

export const useSearchViewStore = create<SearchViewState>((set) => ({
  mode: "table",
  selectedId: null,
  details: null,

  openDetails: (id) => set({ mode: "details", selectedId: id }),
  backToTable: () => set({ mode: "table" }),

  setDetails: (details) => set({ details }),
  clearSelection: () => set({ selectedId: null, details: null }),
}));
