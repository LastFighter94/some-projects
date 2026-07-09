import { Smartphone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import {
  isValidUrl,
  REQUIRED_ERROR_MESSAGE,
  URL_ERROR_MESSAGE,
} from "./validation";

const PREVIEW_APPS = [
  "AviaCrush",
  "AviaCrush",
  "AviaCrush",
  "AviaCrush",
  "AviaCrush",
];

function fieldError(value: string, required: boolean): string | null {
  if (required && !value.trim()) return REQUIRED_ERROR_MESSAGE;
  if (!isValidUrl(value)) return URL_ERROR_MESSAGE;
  return null;
}

export function SectionIosRedirect() {
  const { step2, setStep2 } = usePwaCreateStore();
  const redirectUrlError = step2.iosRedirectEnabled
    ? fieldError(step2.iosRedirectUrl, true)
    : null;
  const appUrlError = step2.iosRedirectEnabled
    ? fieldError(step2.iosAppUrl, true)
    : null;

  return (
    <div className="flex w-[600px] flex-col gap-5 rounded-xl border border-input bg-background pt-5 px-4 pb-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-foreground">
          Редирект для IOS
        </h3>
        <Switch
          checked={step2.iosRedirectEnabled}
          onCheckedChange={(checked) =>
            setStep2({ iosRedirectEnabled: checked })
          }
        />
      </div>

      {step2.iosRedirectEnabled && (
        <>
          <div className="flex items-center gap-3">
            {PREVIEW_APPS.map((name, index) => (
              <div key={index} className="flex w-[104px] flex-col gap-2">
                <div className="flex aspect-square w-full items-center justify-center rounded-[14px] border border-[#E5E5E5] bg-muted shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                  <Smartphone className="size-8 text-muted-foreground" />
                </div>
                <span className="truncate text-sm font-medium text-foreground">
                  {name}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">
              Ссылка на редирект
            </span>
            <Input
              placeholder="https://www.offer-link.com/?geo=/bitcoin-to-"
              value={step2.iosRedirectUrl}
              onChange={(e) => setStep2({ iosRedirectUrl: e.target.value })}
              aria-invalid={!!redirectUrlError}
            />
            {redirectUrlError && (
              <span className="text-xs text-destructive">
                {redirectUrlError}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">
              Ссылка на приложение
            </span>
            <Input
              placeholder="https://www.offer-link.com/?geo=/bitcoin-to-"
              value={step2.iosAppUrl}
              onChange={(e) => setStep2({ iosAppUrl: e.target.value })}
              aria-invalid={!!appUrlError}
            />
            {appUrlError && (
              <span className="text-xs text-destructive">{appUrlError}</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
