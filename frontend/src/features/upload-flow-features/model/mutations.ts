import { useMutation } from "@tanstack/react-query";
import { uploadDomains } from "./api";

export function useUploadDomainsMutation() {
  return useMutation({
    mutationFn: uploadDomains,
  });
}
