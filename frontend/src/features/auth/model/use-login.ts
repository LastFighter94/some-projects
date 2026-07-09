import { useMutation } from "@tanstack/react-query";
import { login as loginApi } from "@/entities/auth";
import { applySession } from "./apply-session";

export function useLoginMutation() {
  return useMutation({
    mutationFn: (vars: { email: string; password: string }) =>
      loginApi({ email: vars.email, password: vars.password }),
    onSuccess: (data) => {
      applySession(data.token, data.user, data.expires_at);
    },
  });
}
