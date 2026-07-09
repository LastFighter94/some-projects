import { useMutation } from "@tanstack/react-query";
import {
  createFilterOverride,
  updateFilterOverride,
  deleteFilterOverride,
  enableFilterOverride,
  disableFilterOverride,
} from "@/entities/filters-pipeline/model/api";
import { usePipelineConfigStore } from "@/entities/filters-pipeline/model/store";
import type {
  CreateFilterOverrideBodyDto,
  UpdateFilterOverrideBodyDto,
} from "@/entities/filters-pipeline/model/types";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";

type CreateArgs = {
  filterName: string;
  body: CreateFilterOverrideBodyDto;
};

type UpdateArgs = {
  filterName: string;
  overrideId: number;
  body: UpdateFilterOverrideBodyDto;
};

type DeleteArgs = {
  filterName: string;
  overrideId: number;
};

type ToggleArgs = {
  filterName: string;
  overrideId: number;
  enabled: boolean;
};

export function useCreateFilterOverrideMutation() {
  return useMutation({
    mutationFn: ({ filterName, body }: CreateArgs) => createFilterOverride(filterName, body),
    onSuccess: (override, { filterName }) => {
      usePipelineConfigStore.getState().applyOverrideCreated(filterName, override);
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: "Override added",
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

export function useUpdateFilterOverrideMutation() {
  return useMutation({
    mutationFn: ({ filterName, overrideId, body }: UpdateArgs) =>
      updateFilterOverride(filterName, overrideId, body),
    onSuccess: (override, { filterName }) => {
      usePipelineConfigStore.getState().applyOverrideUpdated(filterName, override);
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: "Override updated",
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

export function useDeleteFilterOverrideMutation() {
  return useMutation({
    mutationFn: ({ filterName, overrideId }: DeleteArgs) =>
      deleteFilterOverride(filterName, overrideId),
    onSuccess: (_data, { filterName, overrideId }) => {
      usePipelineConfigStore.getState().applyOverrideDeleted(filterName, overrideId);
      useNotifyStore.getState().show({
        type: "success",
        title: "Deleted",
        message: "Override deleted",
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

export function useToggleFilterOverrideMutation() {
  return useMutation({
    mutationFn: ({ filterName, overrideId, enabled }: ToggleArgs) =>
      enabled
        ? enableFilterOverride(filterName, overrideId)
        : disableFilterOverride(filterName, overrideId),
    onSuccess: (_, { filterName, overrideId, enabled }) => {
      const store = usePipelineConfigStore.getState();
      const filter = store.filters.find((f) => f.id === filterName);
      const override = filter?.overrides?.find((o) => o.id === overrideId);
      if (override) {
        store.applyOverrideUpdated(filterName, { ...override, enabled });
      }
      useNotifyStore.getState().show({
        type: "success",
        title: enabled ? "Enabled" : "Disabled",
        message: `Override ${enabled ? "enabled" : "disabled"}`,
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}
