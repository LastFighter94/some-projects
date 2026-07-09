import { create } from "zustand";
import { getAllDictionariesByType } from "@/entities/dictionary/model/api";
import {
  isRegexDictionaryType,
  type DictionaryItemDto,
  type DictionaryType,
} from "@/entities/dictionary/model/types";

import type { PipelineFilterDto, PipelineFilterFieldDto, FilterOverrideDto } from "./types";
import { getPipelineConfig } from "./api";

type PipelineDictionaryDraft = {
  text: string;
  enabled: boolean;
};

type DictionaryItemsByType = Partial<Record<DictionaryType, DictionaryItemDto[]>>;
type DictionaryDraftByType = Partial<Record<DictionaryType, PipelineDictionaryDraft>>;
type DictionarySavingByType = Partial<Record<DictionaryType, boolean>>;

type PipelineConfigState = {
  filters: PipelineFilterDto[];
  activeId: string | null;

  // черновик редактирования (только для выбранного фильтра)
  draftById: Record<
    string,
    { enabled: boolean; fields: Record<string, string | number | boolean> }
  >;
  dictionaryItemsByType: DictionaryItemsByType;
  dictionaryDraftByType: DictionaryDraftByType;
  dictionarySavingByType: DictionarySavingByType;

  isLoading: boolean;
  isDictionariesLoading: boolean;
  isSaving: boolean;
  error: string | null;

  load: () => Promise<void>;
  loadDictionariesForFilter: (filterId: string) => Promise<void>;
  setActive: (id: string) => void;

  // редактирование
  setDraftField: (filterId: string, fieldId: string, value: string | number | boolean) => void;
  setDictionaryDraft: (type: DictionaryType, value: string) => void;
  setDictionaryEnabled: (type: DictionaryType, enabled: boolean) => void;

  resetDraft: (filterId: string) => void;

  // mutation-related state actions (write logic lives in feature hooks)
  setIsSaving: (value: boolean) => void;
  setDictionarySaving: (type: DictionaryType, value: boolean) => void;
  setFilters: (filters: PipelineFilterDto[]) => void;
  setFilterEnabledLocal: (filterId: string, enabled: boolean) => void;
  applyUpdatedFilter: (updated: PipelineFilterDto) => void;
  setDictionaryTypeItems: (type: DictionaryType, items: DictionaryItemDto[]) => void;
  clearError: () => void;

  // overrides
  applyOverrideCreated: (filterId: string, override: FilterOverrideDto) => void;
  applyOverrideUpdated: (filterId: string, override: FilterOverrideDto) => void;
  applyOverrideDeleted: (filterId: string, overrideId: number) => void;
};

export function toFieldsObject(
  fields: PipelineFilterFieldDto[],
): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const f of fields) out[f.id] = f.value;
  return out;
}

export function normalizeDictionaryValue(value: string): string {
  return value.trim();
}

// Собирает текст для textarea.
export function toDictionaryDraft(
  type: DictionaryType,
  items: DictionaryItemDto[],
): PipelineDictionaryDraft {
  const separator = isRegexDictionaryType(type) ? "\n" : ", ";

  return {
    text: items.map((item) => item.value).join(separator),
    enabled: items.length ? items.every((item) => item.enabled) : true,
  };
}

// Разбирает textarea в уникальные значения.
export function getUniqueDictionaryValues(text: string, type: DictionaryType): string[] {
  const values: string[] = [];
  const seen = new Set<string>();
  const parts = isRegexDictionaryType(type) ? text.split(/\r?\n/g) : text.split(/[,\r\n]+/g);

  for (const part of parts) {
    const value = normalizeDictionaryValue(part);
    if (!value || seen.has(value)) continue;

    seen.add(value);
    values.push(value);
  }

  return values;
}

// Загружает словари и их draft.
async function loadDictionariesByTypes(types: DictionaryType[]): Promise<{
  dictionaryItemsByType: DictionaryItemsByType;
  dictionaryDraftByType: DictionaryDraftByType;
}> {
  const entries = await Promise.all(
    types.map(async (type) => {
      const items = await getAllDictionariesByType(type);
      return [type, items] as const;
    }),
  );

  const dictionaryItemsByType: DictionaryItemsByType = {};
  const dictionaryDraftByType: DictionaryDraftByType = {};

  for (const [type, items] of entries) {
    dictionaryItemsByType[type] = items;
    dictionaryDraftByType[type] = toDictionaryDraft(type, items);
  }

  return { dictionaryItemsByType, dictionaryDraftByType };
}

function getEmptyDictionaryState() {
  return {
    dictionaryItemsByType: {},
    dictionaryDraftByType: {},
  } as Pick<PipelineConfigState, "dictionaryItemsByType" | "dictionaryDraftByType">;
}

// Меняет флаг сохранения словаря.
function setDictionarySavingState(type: DictionaryType, value: boolean) {
  return (state: PipelineConfigState) => ({
    dictionarySavingByType: {
      ...state.dictionarySavingByType,
      [type]: value,
    },
  });
}

// Перезагружает один словарь с бэка.
export async function refreshDictionaryType(type: DictionaryType) {
  const items = await getAllDictionariesByType(type);

  return {
    items,
    draft: toDictionaryDraft(type, items),
  };
}

export const usePipelineConfigStore = create<PipelineConfigState>((set, get) => ({
  filters: [],
  activeId: null,
  draftById: {},
  dictionaryItemsByType: {},
  dictionaryDraftByType: {},
  dictionarySavingByType: {},

  isLoading: false,
  isDictionariesLoading: false,
  isSaving: false,
  error: null,

  load: async () => {
    set({
      isLoading: true,
      isDictionariesLoading: false,
      ...getEmptyDictionaryState(),
      error: null,
    });
    try {
      const dto = await getPipelineConfig();
      const filters = (dto.filters ?? []).slice().sort((a, b) => a.order - b.order);

      // инициализируем draft для каждого фильтра
      const draftById: PipelineConfigState["draftById"] = {};
      for (const f of filters) {
        draftById[f.id] = {
          enabled: f.enabled,
          fields: toFieldsObject(f.fields ?? []),
        };
      }

      set((s) => ({
        filters,
        draftById,
        activeId: s.activeId ?? filters[0]?.id ?? null,
        isLoading: false,
      }));
    } catch (e) {
      set({ isLoading: false, error: e instanceof Error ? e.message : "Ошибка загрузки" });
    }
  },

  // Загружает словари активного фильтра.
  loadDictionariesForFilter: async (filterId) => {
    const filter = get().filters.find((item) => item.id === filterId);
    const dictionaryTypes = filter?.dictionaries ?? [];

    set({
      isDictionariesLoading: dictionaryTypes.length > 0,
      ...getEmptyDictionaryState(),
    });

    if (!dictionaryTypes.length) {
      return;
    }

    try {
      const { dictionaryItemsByType, dictionaryDraftByType } =
        await loadDictionariesByTypes(dictionaryTypes);

      if (get().activeId !== filterId) return;

      set({
        dictionaryItemsByType,
        dictionaryDraftByType,
        isDictionariesLoading: false,
      });
    } catch (e) {
      if (get().activeId !== filterId) return;

      set({
        ...getEmptyDictionaryState(),
        isDictionariesLoading: false,
        error: e instanceof Error ? e.message : "Ошибка загрузки словарей",
      });
    }
  },

  setActive: (id) =>
    set({
      activeId: id,
      ...getEmptyDictionaryState(),
      isDictionariesLoading: false,
    }),

  setDraftField: (filterId, fieldId, value) =>
    set((s) => ({
      draftById: {
        ...s.draftById,
        [filterId]: {
          enabled: s.draftById[filterId]?.enabled ?? true,
          fields: { ...(s.draftById[filterId]?.fields ?? {}), [fieldId]: value },
        },
      },
    })),

  setDictionaryDraft: (type, value) =>
    set((s) => ({
      dictionaryDraftByType: {
        ...s.dictionaryDraftByType,
        [type]: {
          enabled: s.dictionaryDraftByType[type]?.enabled ?? true,
          text: value,
        },
      },
    })),

  setDictionaryEnabled: (type, enabled) =>
    set((s) => ({
      dictionaryDraftByType: {
        ...s.dictionaryDraftByType,
        [type]: {
          enabled,
          text: s.dictionaryDraftByType[type]?.text ?? "",
        },
      },
    })),

  resetDraft: (filterId) =>
    set((s) => {
      const original = s.filters.find((f) => f.id === filterId);
      if (!original) return s;

      const nextDictionaryDraftByType = { ...s.dictionaryDraftByType };
      for (const type of original.dictionaries ?? []) {
        nextDictionaryDraftByType[type] = toDictionaryDraft(
          type,
          s.dictionaryItemsByType[type] ?? [],
        );
      }

      return {
        ...s,
        draftById: {
          ...s.draftById,
          [filterId]: {
            enabled: original.enabled,
            fields: toFieldsObject(original.fields ?? []),
          },
        },
        dictionaryDraftByType: nextDictionaryDraftByType,
      };
    }),
  setIsSaving: (value) => set({ isSaving: value }),
  setDictionarySaving: (type, value) => set(setDictionarySavingState(type, value)),
  setFilters: (filters) => set({ filters }),
  setFilterEnabledLocal: (filterId, enabled) =>
    set((s) => ({
      filters: s.filters.map((f) => (f.id === filterId ? { ...f, enabled } : f)),
    })),
  applyUpdatedFilter: (updated) =>
    set((s) => ({
      filters: s.filters.map((f) => (f.id === updated.id ? updated : f)),
      draftById: {
        ...s.draftById,
        [updated.id]: {
          enabled: updated.enabled,
          fields: toFieldsObject(updated.fields ?? []),
        },
      },
    })),
  setDictionaryTypeItems: (type, items) =>
    set((s) => ({
      dictionaryItemsByType: {
        ...s.dictionaryItemsByType,
        [type]: items,
      },
      dictionaryDraftByType: {
        ...s.dictionaryDraftByType,
        [type]: toDictionaryDraft(type, items),
      },
    })),
  clearError: () => set({ error: null }),

  applyOverrideCreated: (filterId, override) =>
    set((s) => ({
      filters: s.filters.map((f) =>
        f.id === filterId ? { ...f, overrides: [...(f.overrides ?? []), override] } : f,
      ),
    })),
  applyOverrideUpdated: (filterId, override) =>
    set((s) => ({
      filters: s.filters.map((f) =>
        f.id === filterId
          ? {
              ...f,
              overrides: (f.overrides ?? []).map((o) => (o.id === override.id ? override : o)),
            }
          : f,
      ),
    })),
  applyOverrideDeleted: (filterId, overrideId) =>
    set((s) => ({
      filters: s.filters.map((f) =>
        f.id === filterId
          ? { ...f, overrides: (f.overrides ?? []).filter((o) => o.id !== overrideId) }
          : f,
      ),
    })),
}));
