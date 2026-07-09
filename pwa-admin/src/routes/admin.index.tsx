import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard } from "@/pages/admin-dashboard-page";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});
