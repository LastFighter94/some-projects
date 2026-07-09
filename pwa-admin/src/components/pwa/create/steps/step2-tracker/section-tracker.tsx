import { Input } from "@/components/ui/input";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useLocales } from "@/hooks/use-locales";
import { BrowserLanguageField } from "./browser-language-field";
import { isValidUrl, URL_ERROR_MESSAGE } from "./validation";

export function SectionTracker() {
  const { step2, setStep2 } = usePwaCreateStore();
  const { locales } = useLocales();
  const error = !isValidUrl(step2.trackerUrl) ? URL_ERROR_MESSAGE : null;

  return (
    <div className="flex w-[600px] flex-col gap-5 rounded-xl border border-input bg-background pt-5 px-4 pb-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">Трекер</h3>

      <div className="flex flex-col gap-1.5">
        <Input
          placeholder="https://www.offer-link.com/?geo=/bit"
          value={step2.trackerUrl}
          onChange={(e) => setStep2({ trackerUrl: e.target.value })}
          aria-invalid={!!error}
        />
        {error && <span className="text-xs text-destructive">{error}</span>}
      </div>

      <BrowserLanguageField locales={locales} />
    </div>
  );
}
