import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getCheckErrorById,
  getCheckErrors,
  getCheckErrorsSummary,
  resolveCheckError,
} from "@/entities/check-error/model/api";
import type {
  CheckErrorDetailDto,
  CheckErrorsListDto,
  CheckErrorsListQuery,
  CheckErrorsSummaryDto,
  CheckErrorsSummaryQuery,
} from "@/entities/check-error/model/types";
import { useNotifyStore } from "@/shared/model/notify.store";
import { getErrorMessage } from "@/shared/lib/get-error-message";

export const checkErrorsKeys = {
  all: ["check-errors"] as const,
  summary: (params: CheckErrorsSummaryQuery) => ["check-errors-summary", params] as const,
  list: (params: CheckErrorsListQuery) => ["check-errors", "list", params] as const,
  detail: (id: number | null | undefined) => ["check-errors", "detail", id] as const,
};

type SummaryQueryOptions = {
  refetchInterval?: number | false;
  staleTime?: number;
  enabled?: boolean;
};

export function useCheckErrorsSummaryQuery(
  params: CheckErrorsSummaryQuery = {},
  options: SummaryQueryOptions = {},
) {
  return useQuery<CheckErrorsSummaryDto>({
    queryKey: checkErrorsKeys.summary(params),
    queryFn: () => getCheckErrorsSummary(params),
    refetchInterval: options.refetchInterval,
    staleTime: options.staleTime ?? 30_000,
    enabled: options.enabled ?? true,
  });
}

type ListQueryOptions = {
  staleTime?: number;
  enabled?: boolean;
};

export function useCheckErrorsListQuery(
  params: CheckErrorsListQuery = {},
  options: ListQueryOptions = {},
) {
  return useQuery<CheckErrorsListDto>({
    queryKey: checkErrorsKeys.list(params),
    queryFn: () => getCheckErrors(params),
    staleTime: options.staleTime ?? 10_000,
    enabled: options.enabled ?? true,
  });
}

export function useCheckErrorByIdQuery(id: number | null) {
  return useQuery<CheckErrorDetailDto>({
    queryKey: checkErrorsKeys.detail(id),
    queryFn: () => getCheckErrorById(id as number),
    enabled: id != null,
    staleTime: 10_000,
  });
}

function notifyError(title: string, error: unknown) {
  useNotifyStore.getState().show({
    type: "error",
    title,
    message: getErrorMessage(error),
  });
}

function notifySuccess(title: string) {
  useNotifyStore.getState().show({ type: "success", title, message: "" });
}

export function useResolveCheckErrorMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isResolved }: { id: number; isResolved: boolean }) =>
      resolveCheckError(id, isResolved),
    onSuccess: (updated) => {
      qc.setQueryData<CheckErrorDetailDto | undefined>(checkErrorsKeys.detail(updated.id), updated);
      void qc.invalidateQueries({ queryKey: ["check-errors"] });
      void qc.invalidateQueries({ queryKey: ["check-errors-summary"] });
      notifySuccess(updated.is_resolved ? "Marked as resolved" : "Reopened");
    },
    onError: (error) => notifyError("Failed to update error", error),
  });
}
