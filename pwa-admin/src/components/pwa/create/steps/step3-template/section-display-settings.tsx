import { Info } from "lucide-react";
import { RadioGroup } from "radix-ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { BrowserBarColor, InstallButtonLoader } from "@/api/pwas";
import {
  INSTALL_BUTTON_LOADER_OPTIONS,
  normalizeInstallButtonLoader,
} from "@/lib/pwa/install-button-loader";
import { cn } from "@/lib/utils";

const BROWSER_BAR_OPTIONS: { value: BrowserBarColor; label: string }[] = [
  { value: "black", label: "Черный" },
  { value: "white", label: "Белый" },
];

export function SectionDisplaySettings() {
  const { step3, setStep3 } = usePwaCreateStore();
  const buttonLoader = normalizeInstallButtonLoader(step3.buttonLoader);

  return (
    <div className="flex w-[600px] flex-col gap-5 rounded-xl border border-input bg-background pt-4 px-4 pb-5 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">
        Настройки отображения
      </h3>

      <Separator orientation="horizontal" />

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">
          Цвет строки браузера
        </span>
        <RadioGroup.Root
          value={step3.browserBarColor}
          onValueChange={(val) =>
            setStep3({ browserBarColor: val as BrowserBarColor })
          }
          className="flex flex-col gap-3"
        >
          {BROWSER_BAR_OPTIONS.map((option) => {
            const isSelected = step3.browserBarColor === option.value;
            return (
              <RadioGroup.Item
                key={option.value}
                value={option.value}
                className={cn(
                  "flex items-center gap-3 rounded-[8px] border p-3 text-left shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-colors cursor-pointer",
                  isSelected
                    ? "border border-primary bg-muted"
                    : "border-input bg-background",
                )}
              >
                <span className="relative flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-background shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                  <RadioGroup.Indicator>
                    <span className="block size-2 rounded-full bg-primary" />
                  </RadioGroup.Indicator>
                </span>
                <span className="text-base text-foreground">
                  {option.label}
                </span>
              </RadioGroup.Item>
            );
          })}
        </RadioGroup.Root>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">
          Загрузчик на кнопке
        </span>
        <Select
          value={buttonLoader}
          onValueChange={(val) =>
            setStep3({
              buttonLoader: normalizeInstallButtonLoader(
                val as InstallButtonLoader,
              ),
            })
          }
        >
          <SelectTrigger className="h-9 w-full justify-between rounded-[8px] border border-input cursor-pointer bg-background px-3 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {INSTALL_BUTTON_LOADER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-start gap-2 rounded-[8px] border-2 border-input bg-muted p-3 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="text-sm text-primary">
          Шаблон подбирается автоматически по ОС устройства пользователя. Оба
          варианта настраиваются на следующем шаге.
        </p>
      </div>
    </div>
  );
}
