import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppPage } from "@/components/layout/AppPage";
import { PwaCreateWizard } from "@/components/pwa/create/pwa-create-wizard";
import { PwaDetailTitle } from "@/components/pwa/pwa-detail-title";
import { OUTLINE_BTN, PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { usePwaEditActions } from "@/hooks/use-pwa-edit-actions";
import { getPwa } from "@/api/pwas";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { PwaCreateStoreProvider } from "@/store/pwa-create-store-provider";
import { cn } from "@/lib/utils";

function PwaEditRoute() {
  return (
    <PwaCreateStoreProvider>
      <PwaEditPage />
    </PwaCreateStoreProvider>
  );
}

export const Route = createFileRoute("/_app/pwa_/$pwaId_/edit")({
  component: PwaEditRoute,
  loader: async ({ params }) => {
    const id = Number(params.pwaId);
    const listCrumb = { label: "PWA list", href: "/pwa" };
    try {
      const aggregate = await getPwa(id);
      if (!aggregate.pwa) {
        return {
          aggregate: null,
          breadcrumbs: [listCrumb, { label: "Не найдено" }],
        };
      }
      return {
        aggregate,
        breadcrumbs: [
          listCrumb,
          { label: aggregate.pwa.name, href: `/pwa/${id}` },
          { label: "Редактирование PWA" },
        ],
      };
    } catch {
      return {
        aggregate: null,
        breadcrumbs: [listCrumb, { label: "Не найдено" }],
      };
    }
  },
});

function PwaEditPage() {
  const { pwaId } = Route.useParams();
  const { aggregate } = Route.useLoaderData();
  const loadFromAggregate = usePwaCreateStore((s) => s.loadFromAggregate);
  const reset = usePwaCreateStore((s) => s.reset);
  const loadedRef = React.useRef(false);

  const { nextStep, prevStep, save, cancel, loading, currentStep } =
    usePwaEditActions(Number(pwaId));

  React.useEffect(() => {
    if (!aggregate?.pwa || loadedRef.current) return;
    loadFromAggregate(aggregate);
    loadedRef.current = true;
    return () => {
      loadedRef.current = false;
      reset();
    };
  }, [aggregate, loadFromAggregate, reset]);

  if (!aggregate?.pwa) {
    return (
      <AppPage>
        <p className="text-sm text-muted-foreground">PWA не найдена</p>
      </AppPage>
    );
  }

  const isFirst = currentStep === 1;
  const isLast = currentStep === 4;

  return (
    <AppPage className="pb-0">
      <div className="flex min-h-[calc(100dvh-3.5rem-1.5rem)] flex-col gap-6">
        <PwaDetailTitle pwa={aggregate.pwa} pwaId={Number(pwaId)} editing />
        <PwaCreateWizard />

        <div className="mt-auto flex w-full shrink-0 items-center justify-between pt-4 pb-8">
          <button
            type="button"
            disabled={loading}
            onClick={save}
            className={cn(
              "text-sm font-medium text-[#0A0A0A] transition-colors dark:text-[#F8FAFC]",
              loading
                ? "cursor-wait opacity-70"
                : "cursor-pointer hover:text-[#0A0A0A]/80 disabled:pointer-events-none disabled:opacity-50",
            )}
          >
            {loading ? "Сохранение..." : "Сохранить"}
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={cancel}
              className={OUTLINE_BTN}
            >
              Отмена
            </button>

            {!isFirst && (
              <button
                type="button"
                disabled={loading}
                onClick={prevStep}
                className={OUTLINE_BTN}
              >
                Назад
              </button>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={isLast ? save : nextStep}
              className={cn(PRIMARY_BTN, loading && "cursor-wait opacity-70")}
            >
              {loading
                ? "Сохранение..."
                : isLast
                  ? "Сохранить и выйти"
                  : "Далее"}
            </button>
          </div>
        </div>
      </div>
    </AppPage>
  );
}
