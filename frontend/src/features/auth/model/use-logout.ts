import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { logoutRequest, resetBootstrap, useSessionStore } from "@/entities/auth";

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useCallback(async () => {
    await logoutRequest();
    useSessionStore.getState().clear();
    resetBootstrap();
    queryClient.clear();
    navigate("/login", { replace: true });
  }, [navigate, queryClient]);
}
