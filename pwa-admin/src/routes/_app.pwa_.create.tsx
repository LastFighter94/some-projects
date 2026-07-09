import { createFileRoute } from "@tanstack/react-router";
import { AppPage } from "@/components/layout/AppPage";
import { PwaCreateWizard } from "@/components/pwa/create/pwa-create-wizard";
import { OUTLINE_BTN, PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { usePwaCreateActions } from "@/hooks/use-pwa-create-actions";
import { cn } from "@/lib/utils";
import { PwaCreateStoreProvider } from "@/store/pwa-create-store-provider";

function PwaCreateRoute() {
  return (
    <PwaCreateStoreProvider>
      <PwaCreatePage />
    </PwaCreateStoreProvider>
  );
}

export const Route = createFileRoute("/_app/pwa_/create")({
  component: PwaCreateRoute,
  staticData: {
    breadcrumbs: [{ label: "PWA", href: "/pwa" }, { label: "Создание PWA" }],
  },
});

function PwaCreatePage() {
  const { nextStep, prevStep, saveDraft, cancel, loading, currentStep } =
    usePwaCreateActions();

  const isFirst = currentStep === 1;
  const isLast = currentStep === 4;

  return (
    <AppPage className="pb-0">
      <div className="flex min-h-[calc(100dvh-3.5rem-1.5rem)] flex-col">
        <PwaCreateWizard />

        <div className="mt-auto flex w-full shrink-0 items-center justify-between pt-4 pb-8">
          <button
            type="button"
            disabled={loading}
            onClick={saveDraft}
            className={cn(
              "text-sm font-medium text-[#0A0A0A] transition-colors dark:text-[#F8FAFC]",
              loading
                ? "cursor-wait opacity-70"
                : "cursor-pointer hover:text-[#0A0A0A]/80 disabled:pointer-events-none disabled:opacity-50",
            )}
          >
            {loading ? "Сохранение..." : "Сохранить черновик"}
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
              onClick={isLast ? saveDraft : nextStep}
              className={cn(PRIMARY_BTN, loading && "cursor-wait opacity-70")}
            >
              {loading
                ? "Сохранение..."
                : isLast
                  ? "Сохранить и запустить"
                  : "Далее"}
            </button>
          </div>
        </div>
      </div>
    </AppPage>
  );
}
