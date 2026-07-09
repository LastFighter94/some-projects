import { Input } from "@/components/ui/input";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { isValidUrl, URL_ERROR_MESSAGE } from "./validation";

export function SectionOfftargetUrl() {
  const { step2, setStep2 } = usePwaCreateStore();
  const error = !isValidUrl(step2.offtargetUrl) ? URL_ERROR_MESSAGE : null;

  return (
    <div className="flex w-[600px] flex-col gap-5 rounded-xl border border-input bg-background pt-5 px-4 pb-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">
        Ссылка для нецелевого трафика
      </h3>

      <div className="flex flex-col gap-1.5">
        <Input
          placeholder="https://www.offer-link.com/?geo=/bit"
          value={step2.offtargetUrl}
          onChange={(e) => setStep2({ offtargetUrl: e.target.value })}
          aria-invalid={!!error}
        />
        {error && <span className="text-xs text-destructive">{error}</span>}
      </div>
    </div>
  );
}
