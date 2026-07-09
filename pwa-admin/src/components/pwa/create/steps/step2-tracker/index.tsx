import { Separator } from "@/components/ui/separator";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { SectionMultiGeo } from "./section-multi-geo";
import { SectionTracker } from "./section-tracker";
import { SectionIosRedirect } from "./section-ios-redirect";
import { SectionOfftargetUrl } from "./section-offtarget-url";
import { SectionWhiteSource } from "./section-white-source";
import { SectionUaBlacklist } from "./section-ua-blacklist";
import { SectionAdditionalSettings } from "./section-additional-settings";

export function Step2Tracker() {
  const { step2 } = usePwaCreateStore();

  return (
    <div className="flex flex-col gap-[16px]">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl max-lg:text-[20px] font-semibold text-foreground">
          Шаг 2 - Трекер
        </h2>
        <p className="text-base text-[#737373]">
          Настройте логику маршрутизации трафика — куда перенаправлять
          <br />
          пользователей в зависимости от гео и типа трафика.
        </p>
      </div>

      <Separator orientation="horizontal" />

      <SectionMultiGeo />
      {!step2.multiGeoEnabled && <SectionTracker />}
      <SectionIosRedirect />
      <SectionOfftargetUrl />
      <SectionWhiteSource />
      <SectionUaBlacklist />
      <SectionAdditionalSettings />
    </div>
  );
}
