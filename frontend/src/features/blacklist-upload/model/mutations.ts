import { useMutation } from "@tanstack/react-query";
import { importBlacklistDomains, uploadBlacklistFile } from "./api";

export function useUploadBlacklistMutation() {
  return useMutation({
    mutationFn: uploadBlacklistFile,
  });
}

export function useImportBlacklistMutation() {
  return useMutation({
    mutationFn: importBlacklistDomains,
  });
}
