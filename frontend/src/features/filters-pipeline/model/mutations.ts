import { useMutation } from "@tanstack/react-query";
import {
  createDictionaryBulk,
  deleteDictionary,
  disableDictionaryType,
  enableDictionaryType,
  getAllDictionariesByType,
} from "@/entities/dictionary/model/api";
import type { DictionaryType } from "@/entities/dictionary/model/types";
import {
  getUniqueDictionaryValues,
  normalizeDictionaryValue,
  usePipelineConfigStore,
} from "@/entities/filters-pipeline/model/store";
import { updatePipelineFilter } from "@/entities/filters-pipeline/model/api";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";

type ToggleFilterArgs = {
  filterId: string;
  enabled: boolean;
};

type SaveFilterArgs = {
  filterId: string;
};

type SaveDictionaryArgs = {
  type: DictionaryType;
};

export function useTogglePipelineFilterEnabledMutation() {
  return useMutation({
    mutationFn: ({ filterId, enabled }: ToggleFilterArgs) =>
      updatePipelineFilter(filterId, { enabled }),
    onMutate: ({ filterId, enabled }) => {
      const prevFilters = usePipelineConfigStore.getState().filters;
      usePipelineConfigStore.getState().setFilterEnabledLocal(filterId, enabled);
      return { prevFilters };
    },
    onSuccess: (updated) => {
      usePipelineConfigStore.getState().applyUpdatedFilter(updated);
    },
    onError: (error, _vars, context) => {
      if (context?.prevFilters) {
        usePipelineConfigStore.getState().setFilters(context.prevFilters);
      }

      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

export function useSavePipelineFilterMutation() {
  return useMutation({
    mutationFn: ({ filterId }: SaveFilterArgs) => {
      const draft = usePipelineConfigStore.getState().draftById[filterId];
      if (!draft) throw new Error("Draft not found");

      return updatePipelineFilter(filterId, {
        enabled: draft.enabled,
        fields: draft.fields,
      });
    },
    onMutate: () => {
      usePipelineConfigStore.getState().setIsSaving(true);
    },
    onSuccess: (updated) => {
      usePipelineConfigStore.getState().applyUpdatedFilter(updated);
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: "Filter settings updated",
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
    onSettled: () => {
      usePipelineConfigStore.getState().setIsSaving(false);
    },
  });
}

export function useSavePipelineDictionaryMutation() {
  return useMutation({
    mutationFn: async ({ type }: SaveDictionaryArgs) => {
      const state = usePipelineConfigStore.getState();
      const currentItems = state.dictionaryItemsByType[type] ?? [];
      const dictionaryDraft = state.dictionaryDraftByType[type] ?? {
        text: currentItems.map((item) => item.value).join(", "),
        enabled: currentItems.length ? currentItems.every((item) => item.enabled) : true,
      };

      const nextValues = getUniqueDictionaryValues(dictionaryDraft.text, type);
      const nextValuesSet = new Set(nextValues);
      const currentValuesSet = new Set(
        currentItems.map((item) => normalizeDictionaryValue(item.value)),
      );

      const valuesToCreate = nextValues.filter((value) => !currentValuesSet.has(value));
      const itemsToDelete = currentItems.filter(
        (item) => !nextValuesSet.has(normalizeDictionaryValue(item.value)),
      );
      const shouldToggleDictionaryEnabled =
        currentItems.length > 0 &&
        currentItems.some(
          (item) =>
            nextValuesSet.has(normalizeDictionaryValue(item.value)) &&
            item.enabled !== dictionaryDraft.enabled,
        );

      if (valuesToCreate.length) {
        await createDictionaryBulk({
          type,
          values: valuesToCreate,
          enabled: dictionaryDraft.enabled,
        });
      }

      if (itemsToDelete.length) {
        await Promise.all(itemsToDelete.map((item) => deleteDictionary(item.id)));
      }

      if (shouldToggleDictionaryEnabled) {
        if (dictionaryDraft.enabled) await enableDictionaryType(type);
        else await disableDictionaryType(type);
      }

      const items = await getAllDictionariesByType(type);
      return { type, items };
    },
    onMutate: ({ type }) => {
      usePipelineConfigStore.getState().setDictionarySaving(type, true);
    },
    onSuccess: ({ type, items }) => {
      usePipelineConfigStore.getState().setDictionaryTypeItems(type, items);
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: `Dictionary ${type} updated`,
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
    onSettled: async (_data, _error, { type }) => {
      if (_error) {
        try {
          const items = await getAllDictionariesByType(type);
          usePipelineConfigStore.getState().setDictionaryTypeItems(type, items);
        } catch {
          // ignore refresh errors, keep previous local state
        }
      }
      usePipelineConfigStore.getState().setDictionarySaving(type, false);
    },
  });
}
