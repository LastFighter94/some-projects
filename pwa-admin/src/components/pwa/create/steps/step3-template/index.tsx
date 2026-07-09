import { Separator } from "@/components/ui/separator";
import { SectionDisplaySettings } from "./section-display-settings";
import { PhonePreview } from "@/components/pwa/create/phone-preview";

export function Step3Template() {
  return (
    <div className="flex flex-col gap-[16px]">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl max-lg:text-[20px] font-semibold text-foreground">
          Шаг 3 - Шаблон
        </h2>
        <p className="text-base text-[#737373]">
          Шаблон Выберите визуальный стиль установочной страницы. Шаблон
          определяет
          <br />
          как выглядит PWA в зависимости от платформы пользователя.
        </p>
      </div>

      <Separator orientation="horizontal" />

      <div className="flex items-start gap-3">
        <SectionDisplaySettings />
        <PhonePreview />
      </div>
    </div>
  );
}
