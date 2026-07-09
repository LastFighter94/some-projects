import { createFileRoute, redirect } from "@tanstack/react-router";
import { useAuthStore } from "@/store/use-auth-store";
import { AppLayout } from "@/components/layout/AppLayout";

export const Route = createFileRoute("/_app")({
  beforeLoad: () => {
    if (!useAuthStore.getState().isAuthenticated()) {
      throw redirect({ to: "/login" });
    }
  },
  component: AppLayout,
});
