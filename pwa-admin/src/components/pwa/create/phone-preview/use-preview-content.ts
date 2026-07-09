import { createContext, useContext } from "react";
import type { TranslationEntry } from "@/api/pwas";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useReference } from "@/hooks/use-reference";
import { normalizeInstallButtonLoader } from "@/lib/pwa/install-button-loader";
import { getTranslationValue } from "@/components/pwa/create/steps/step4-content/general/translation-utils";

export const PreviewTranslationsContext = createContext<
  TranslationEntry[] | null | undefined
>(undefined);

export function usePreviewTranslations(): TranslationEntry[] | null {
  const ctx = useContext(PreviewTranslationsContext);
  return ctx ?? null;
}

function sortByOrder<T extends { sort_order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sort_order - b.sort_order);
}

export function usePreviewContentFields() {
  const { step3, step4 } = usePwaCreateStore();
  const translations = usePreviewTranslations();
  const { data: ref } = useReference();

  const tv = (path: string, fallback: string) =>
    getTranslationValue(translations, path) ?? fallback;

  const categoryRaw = tv("content.category", step4.category);
  const category =
    ref?.categories.find((c) => c.code === categoryRaw)?.name ?? categoryRaw;

  return {
    step4,
    buttonLoader: normalizeInstallButtonLoader(step3.buttonLoader),
    appName: tv("content.app_name", step4.appName),
    publisher: tv("content.publisher", step4.publisher),
    category,
    ageRating: tv("content.age_rating", step4.ageRating),
    lastUpdatedDate: tv("content.last_updated_date", step4.lastUpdatedDate),
    mainDescription: tv("content.main_description", step4.mainDescription),
    sortedReviews: sortByOrder(step4.reviews),
    sortedRecommended: sortByOrder(step4.recommended),
    sortedScreenshots: sortByOrder(step4.screenshots),
  };
}
