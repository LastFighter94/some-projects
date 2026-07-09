import { createFileRoute } from "@tanstack/react-router";
import { IntegrationsPage } from "@/pages/integrations-page";

export const Route = createFileRoute("/_app/integrations")({
  component: IntegrationsPage,
  staticData: {
    breadcrumbs: [{ label: "Главная", href: "/" }, { label: "Интеграции" }],
  },
});
