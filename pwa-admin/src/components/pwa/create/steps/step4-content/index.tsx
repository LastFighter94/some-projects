import * as React from "react";
import { Sparkles } from "lucide-react";
import { deleteTranslation, getTranslations } from "@/api/pwas";
import type { TranslationEntry } from "@/api/pwas";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { TranslationLocalesBar } from "./translation-locales-bar";
import { GeneralTab } from "./general";
import { AppstoreTab } from "./appstore";
import { GooglePlayTab } from "./googleplay";
import { ReviewsTab } from "./reviews";
import { PhonePreview } from "@/components/pwa/create/phone-preview";
import { PwaAiGenerateModal } from "@/components/pwa/create/modals/pwa-ai-generate-modal";
import { PwaAiTranslateModal } from "@/components/pwa/create/modals/pwa-ai-translate-modal";

const TABS_WITH_AI = ["general", "appstore", "googleplay"] as const;

function resolveLocales(meta: {
  defaultLocale: string;
  translationLocales: string[];
}): string[] {
  if (meta.translationLocales.length > 0) return meta.translationLocales;
  return [meta.defaultLocale || "ru"];
}

export function Step4Content() {
  const { draftId, meta, setMeta } = usePwaCreateStore();
  const locales = resolveLocales(meta);
  const baseLocale = locales[0] ?? meta.defaultLocale ?? "ru";

  const [activeLocale, setActiveLocale] = React.useState(baseLocale);
  const activeLocaleResolved = locales.includes(activeLocale)
    ? activeLocale
    : baseLocale;

  const [activeTab, setActiveTab] = React.useState("general");
  const [aiModalOpen, setAiModalOpen] = React.useState(false);
  const [translateModalOpen, setTranslateModalOpen] = React.useState(false);

  const [localeCache, setLocaleCache] = React.useState<
    Record<string, TranslationEntry[]>
  >({});
  const [localeLoading, setLocaleLoading] = React.useState(false);

  async function handleSelectLocale(locale: string) {
    setActiveLocale(locale);

    // базовая локаль — данные уже в сторе, не грузим
    if (locale === baseLocale || !draftId || localeCache[locale]) return;

    setLocaleLoading(true);
    try {
      const { translations } = await getTranslations(draftId, locale);
      setLocaleCache((prev) => ({ ...prev, [locale]: translations }));
    } catch {
      toast.error("Не удалось загрузить перевод");
      // фоллбэк: поля покажут значения базовой локали, ничего не сломается
    } finally {
      setLocaleLoading(false);
    }
  }

  const activeTranslations =
    activeLocaleResolved !== baseLocale
      ? (localeCache[activeLocaleResolved] ?? null)
      : null;

  function handleAddLocales(added: string[]) {
    const current = resolveLocales(meta);
    setMeta({
      translationLocales: [
        ...current,
        ...added.filter((l) => !current.includes(l)),
      ],
    });
  }

  function handleRemoveLocale(locale: string) {
    const next = locales.filter((l) => l !== locale);
    setMeta({ translationLocales: next });
    if (activeLocaleResolved === locale) {
      setActiveLocale(next[0] ?? baseLocale);
    }
    // чистим кеш удалённой локали
    setLocaleCache((prev) => {
      const copy = { ...prev };
      delete copy[locale];
      return copy;
    });
    if (draftId) {
      deleteTranslation(draftId, locale).catch(console.error);
    }
  }

  const showAiButton = (TABS_WITH_AI as readonly string[]).includes(activeTab);

  return (
    <div className="flex flex-col gap-5">
      <div className="w-[820px] flex items-center justify-between">
        <h2 className="text-2xl max-lg:text-[20px] font-semibold text-foreground">
          Шаг 4 - Контент
        </h2>
        {showAiButton && (
          <button
            type="button"
            onClick={() => setAiModalOpen(true)}
            className={PRIMARY_BTN}
          >
            <Sparkles className="size-3 shrink-0" />
            Сгенерировать контент AI
          </button>
        )}
      </div>

      <PwaAiGenerateModal open={aiModalOpen} onOpenChange={setAiModalOpen} />
      <PwaAiTranslateModal
        open={translateModalOpen}
        onOpenChange={setTranslateModalOpen}
        currentLocales={locales}
        onSuccess={handleAddLocales}
      />

      <Tabs defaultValue="general" onValueChange={setActiveTab}>
        <div className="flex flex-col gap-5">
          <TabsList variant="pills" className="w-[820px]">
            <TabsTrigger value="general">Общее</TabsTrigger>
            <TabsTrigger value="appstore">AppStore</TabsTrigger>
            <TabsTrigger value="googleplay">GooglePlay</TabsTrigger>
            <TabsTrigger value="reviews">Отзывы</TabsTrigger>
          </TabsList>

          <TranslationLocalesBar
            locales={locales}
            activeLocale={activeLocaleResolved}
            onSelect={handleSelectLocale}
            onRemove={handleRemoveLocale}
            onAddClick={() => setTranslateModalOpen(true)}
          />

          <Separator />
        </div>

        <TabsContent value="general">
          <div className="flex items-start gap-5">
            <GeneralTab
              translations={activeTranslations}
              translationsLoading={localeLoading}
            />
            <div className="sticky top-5 pt-5">
              <PhonePreview translations={activeTranslations} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="appstore">
          <div className="flex items-start gap-5">
            <AppstoreTab />
            <div className="sticky top-5 pt-5">
              <PhonePreview translations={activeTranslations} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="googleplay">
          <div className="flex items-start gap-5">
            <GooglePlayTab />
            <div className="sticky top-5 pt-5">
              <PhonePreview
                defaultPlatform="android"
                translations={activeTranslations}
              />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="reviews">
          <div className="flex items-start gap-5">
            <ReviewsTab />
            <div className="sticky top-5 pt-5">
              <PhonePreview translations={activeTranslations} />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
