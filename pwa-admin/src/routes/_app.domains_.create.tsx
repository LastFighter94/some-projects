import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AppPage } from "@/components/layout/AppPage";
import { Step1Domain } from "@/components/pwa/create/steps/step1-domain";
import { PwaCreateStoreProvider } from "@/store/pwa-create-store-provider";

function DomainCreateRoute() {
  return (
    <PwaCreateStoreProvider>
      <DomainCreatePage />
    </PwaCreateStoreProvider>
  );
}

export const Route = createFileRoute("/_app/domains_/create")({
  component: DomainCreateRoute,
  staticData: {
    breadcrumbs: [
      { label: "Домены", href: "/domains" },
      { label: "Добавить домен" },
    ],
  },
});

function DomainCreatePage() {
  return (
    <AppPage>
      <div className="flex items-center gap-3">
        <Link
          to="/domains"
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-xs transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
        </Link>
        <div
          role="heading"
          aria-level={1}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Добавить домен
        </div>
      </div>

      <Step1Domain hideTitle isDomainPage />
    </AppPage>
  );
}
