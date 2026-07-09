import { useMutation } from "@tanstack/react-query";
import { googleInit } from "@/entities/auth";

export function useGoogleLoginMutation() {
  return useMutation({
    mutationFn: () => googleInit(),
    onSuccess: (data) => {
      window.location.href = data.url;
    },
  });
}
