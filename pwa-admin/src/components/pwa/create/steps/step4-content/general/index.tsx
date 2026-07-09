import { DescriptionSection } from "./description-section";
import { MainSection } from "./main-section";
import { MediaTemplateSection } from "./media-template-section";
import { MultilangSection } from "./multilang-section";
import { RatingsSection } from "./ratings-section";
import { RecommendedSection } from "./recommended-section";
import type { TranslationEntry } from "@/api/pwas";

type Props = {
  translations?: TranslationEntry[] | null;
  translationsLoading?: boolean;
};

export function GeneralTab({ translations, translationsLoading }: Props) {
  return (
    <div className="flex flex-col gap-[16px] py-5">
      <MediaTemplateSection />
      <MainSection
        translations={translations}
        translationsLoading={translationsLoading}
      />
      <RatingsSection />
      <DescriptionSection
        translations={translations}
        translationsLoading={translationsLoading}
      />
      <MultilangSection />
      <RecommendedSection />
    </div>
  );
}
