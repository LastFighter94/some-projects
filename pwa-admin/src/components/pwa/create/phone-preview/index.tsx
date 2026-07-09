import { useState } from "react";
import type { TranslationEntry } from "@/api/pwas";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IosFrame } from "./ios-frame";
import { AndroidFrame } from "./android-frame";
import { PreviewTranslationsContext } from "./use-preview-content";

type Platform = "ios" | "android";

export function PhonePreview({
  defaultPlatform = "ios",
  translations = null,
}: {
  defaultPlatform?: Platform;
  translations?: TranslationEntry[] | null;
}) {
  const [platform, setPlatform] = useState<Platform>(defaultPlatform);

  return (
    <PreviewTranslationsContext.Provider value={translations}>
      <div className="flex w-[200px] flex-col gap-3">
        {platform === "ios" ? <IosFrame /> : <AndroidFrame />}

        <Tabs
          value={platform}
          onValueChange={(val) => setPlatform(val as Platform)}
        >
          <TabsList variant="pills" className="w-[200px]">
            <TabsTrigger value="ios" className="flex-1">
              IOS
            </TabsTrigger>
            <TabsTrigger value="android" className="flex-1">
              Android
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </PreviewTranslationsContext.Provider>
  );
}
