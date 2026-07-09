import { createFileRoute } from "@tanstack/react-router";
import { StatsPage } from "@/pages/stats-page";

export const Route = createFileRoute("/_app/stats/")({
  component: StatsPage,
  staticData: {
    breadcrumbs: [{ label: "Статистика" }],
  },
});
