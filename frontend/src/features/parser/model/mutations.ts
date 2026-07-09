import { useMutation, useQueryClient } from "@tanstack/react-query";

import { defaultParserNameFromUrl } from "@/entities/parser/lib/parser-name";
import {
  createParser,
  deleteParser,
  disableParser,
  enableParser,
  runParser,
  updateParser,
} from "@/entities/parser/model/parser.api";
import type { ParsersListDataDto } from "@/entities/parser/model/types";
import type { ParserLinkFormValues } from "@/features/parser-link/model/types";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";

export function useCreateParserMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (
      values: ParserLinkFormValues,
    ): Promise<{ runOk: true } | { runOk: false; runError: unknown }> => {
      const parser = await createParser({
        name: defaultParserNameFromUrl(values.url),
        start_url: values.url,
        enabled: true,
        depth: values.parseDepth,
        period_hours: values.parseFrequency,
      });
      try {
        await runParser(parser.id);
        return { runOk: true };
      } catch (runError) {
        return { runOk: false, runError };
      }
    },
    onSuccess: async (result) => {
      await qc.invalidateQueries({ queryKey: ["parsers"] });
      if (result.runOk) {
        useNotifyStore.getState().show({
          type: "success",
          title: "Saved",
          message: "Parser added and started",
        });
      } else {
        useNotifyStore.getState().show({
          type: "error",
          title: "Parser added",
          message: `Autostart failed: ${getErrorMessage(result.runError)}`,
        });
      }
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(e),
      });
    },
  });
}

export function useUpdateParserMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, values }: { id: number; values: ParserLinkFormValues }) =>
      updateParser(id, {
        name: defaultParserNameFromUrl(values.url),
        start_url: values.url,
        depth: values.parseDepth,
        period_hours: values.parseFrequency,
      }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["parsers"] });
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: "Parser updated",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(e),
      });
    },
  });
}

export function useDeleteParserMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: number }) => deleteParser(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["parsers"] });
      useNotifyStore.getState().show({
        type: "success",
        title: "Deleted",
        message: "Parser deleted",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Delete error",
        message: getErrorMessage(e),
      });
    },
  });
}

export function useToggleParserEnabledMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, enabled }: { id: number; enabled: boolean }) =>
      enabled ? enableParser(id) : disableParser(id),
    onMutate: async (vars) => {
      await qc.cancelQueries({ queryKey: ["parsers", "list"] });

      const previous = qc.getQueriesData<ParsersListDataDto>({
        queryKey: ["parsers", "list"],
      });

      qc.setQueriesData<ParsersListDataDto>({ queryKey: ["parsers", "list"] }, (old) =>
        old
          ? {
              ...old,
              parsers: old.parsers.map((p) =>
                p.id === vars.id ? { ...p, enabled: vars.enabled } : p,
              ),
            }
          : old,
      );

      return { previous };
    },
    onSuccess: (_, vars) => {
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: vars.enabled ? "Parser enabled" : "Parser disabled",
      });
    },
    onError: (e, _, context) => {
      if (context?.previous) {
        for (const [key, data] of context.previous) {
          qc.setQueryData(key, data);
        }
      }
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(e),
      });
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["parsers"] });
    },
  });
}
