import { createFileRoute } from "@tanstack/react-router";
import { DomainsPage } from "@/pages/domains-page";

export const Route = createFileRoute("/_app/domains")({
  component: DomainsPage,
  staticData: {
    breadcrumbs: [{ label: "Главная", href: "/" }, { label: "Домены" }],
  },
});
