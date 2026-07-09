import { createFileRoute } from "@tanstack/react-router";
import { AppPage } from "@/components/layout/AppPage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { OUTLINE_BTN, PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { PushCreateForm } from "@/components/push/create/push-create-form";
import { PushSegmentationForm } from "@/components/push/create/push-segmentation-form";
import { CommonPlatformStatistics } from "@/components/push/create/common-platform-statistics";
import { usePushCreateActions } from "@/hooks/use-push-create-actions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/push_/create")({
  component: PushCreatePage,
  staticData: {
    breadcrumbs: [
      { label: "Push рассылки", href: "/push" },
      { label: "Создание Push рассылки" },
    ],
  },
});

function PushCreatePage() {
  const { saveDraft, saveAndLaunch, cancel, loading } = usePushCreateActions();

  return (
    <AppPage className="pb-0">
      <div className="flex min-h-[calc(100dvh-3.5rem-1.5rem)] flex-col">
        <div className="flex flex-col gap-5">
          <div
            role="heading"
            aria-level={1}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Создание Push-рассылки
          </div>

          <Tabs defaultValue="form" className="mt-0 flex-1">
            <TabsList variant="pills" className="w-[55%]">
              <TabsTrigger value="form">Форма настройки рассылки</TabsTrigger>
              <TabsTrigger value="segmentation">Сегментация PUSH</TabsTrigger>
            </TabsList>

            <Separator orientation="horizontal" className="my-5" />

            <div className="flex items-start gap-6">
              {/*
              forceMount + hidden: оба таба остаются в DOM, чтобы не терять локальное
              состояние (файлы/превью, пикеры, MultiSelect) и данные в usePushCreateStore
              при переключении «Форма» ↔ «Сегментация».

              Побочные эффекты при загрузке страницы (параллельно, без конфликтов):
              — Форма: getTags (params), useReference/useTimezones (schedule) — кэш модулей.
              — Сегментация: fetchPwas, getTags, getCountries — отдельные поля стора
                (pwaIds/pwaTags/…), не пересекаются с tags/name формы.
            */}
              <div className="flex w-[55%] flex-col gap-6">
                <TabsContent
                  value="form"
                  forceMount
                  className="data-[state=inactive]:hidden"
                >
                  <PushCreateForm />
                </TabsContent>
                <TabsContent
                  value="segmentation"
                  forceMount
                  className="data-[state=inactive]:hidden"
                >
                  <PushSegmentationForm />
                </TabsContent>
              </div>

              <CommonPlatformStatistics />
            </div>
          </Tabs>
        </div>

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
            <button
              type="button"
              disabled={loading}
              onClick={saveAndLaunch}
              className={cn(PRIMARY_BTN, loading && "cursor-wait opacity-70")}
            >
              {loading ? "Сохранение..." : "Сохранить и запустить"}
            </button>
          </div>
        </div>
      </div>
    </AppPage>
  );
}
