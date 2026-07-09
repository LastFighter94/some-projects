import { Textarea } from "@/components/ui/textarea";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { TranslationEntry } from "@/api/pwas";
import { getTranslationValue } from "./translation-utils";
import { previewDefaultDescription } from "@/components/pwa/create/phone-preview/preview-defaults";

type Props = {
  translations?: TranslationEntry[] | null;
  translationsLoading?: boolean;
};

export function DescriptionSection({
  translations,
  translationsLoading,
}: Props) {
  const { step4, setStep4 } = usePwaCreateStore();

  const isTranslated = !!translations;
  const description =
    getTranslationValue(translations, "content.main_description") ??
    step4.mainDescription;

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">Описание</h3>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="description-section-main"
          className="text-sm font-medium text-foreground"
        >
          Основное описание
        </label>
        <Textarea
          id="description-section-main"
          variant="outlined"
          placeholder={previewDefaultDescription()}
          value={translationsLoading ? "Загрузка…" : description}
          readOnly={isTranslated}
          onChange={
            isTranslated
              ? undefined
              : (e) => setStep4({ mainDescription: e.target.value })
          }
        />
      </div>
    </div>
  );
}
