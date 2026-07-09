import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { Step2 } from "@/store/use-pwa-create-store";

const SETTINGS: { key: keyof Step2; label: string }[] = [
  { key: "passGet", label: "Прокидывать GET" },
  { key: "fullscreen", label: "Открывать Fullscreen" },
  { key: "cookies", label: "Файлы cookies" },
  { key: "ignoreCloak", label: "Игнорирование клоаки" },
  { key: "trafficBack", label: "Использовать трафик-бэк" },
  { key: "utmSource", label: "Использовать utm_source" },
];

export function SectionAdditionalSettings() {
  const { step2, setStep2 } = usePwaCreateStore();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex w-[600px] flex-col gap-5 rounded-xl border border-input bg-background pt-5 px-4 pb-4 shadow-sm">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-3 self-start cursor-pointer"
      >
        <h3 className="text-xl font-semibold text-foreground">
          Дополнительные настройки
        </h3>
        {expanded ? (
          <ChevronUp className="size-4 text-foreground" />
        ) : (
          <ChevronDown className="size-4 text-foreground" />
        )}
      </button>

      {expanded && (
        <div className="grid grid-cols-2 gap-4">
          {SETTINGS.map(({ key, label }) => (
            <label key={key} className="flex items-center gap-3">
              <Checkbox
                checked={step2[key] as boolean}
                onCheckedChange={(checked) =>
                  setStep2({ [key]: checked === true })
                }
                className="rounded-[6px]"
              />
              <span className="text-sm font-medium text-foreground">
                {label}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
