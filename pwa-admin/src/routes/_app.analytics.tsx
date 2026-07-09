import { createFileRoute } from "@tanstack/react-router";
import { AnalyticsPage } from "@/pages/analytics-page";

export const Route = createFileRoute("/_app/analytics")({
  component: AnalyticsPage,
  staticData: {
    breadcrumbs: [{ label: "PWA", href: "/pwa" }, { label: "Аналитика" }],
  },
});
