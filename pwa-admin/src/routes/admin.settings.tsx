import { createFileRoute } from "@tanstack/react-router";
import { AdminSettings } from "@/pages/admin-settings-page";

export const Route = createFileRoute("/admin/settings")({
  component: AdminSettings,
});
