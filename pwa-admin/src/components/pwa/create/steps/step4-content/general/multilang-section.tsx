import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { step4SelectTriggerClass } from "../field-styles";
import { useLocales } from "@/hooks/use-locales";

export function MultilangSection() {
  const { meta, setMeta } = usePwaCreateStore();
  const { locales } = useLocales();

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">Мультиязычность</h3>

      <div className="flex items-center justify-between">
        <span className="text-base text-foreground">
          Использовать язык браузера
        </span>
        <Switch
          checked={meta.useBrowserLanguage}
          onCheckedChange={(checked) =>
            setMeta({ useBrowserLanguage: checked })
          }
        />
      </div>

      <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      <div className="flex flex-col gap-2">
        <label
          htmlFor="multilang-section-fallback"
          className="text-sm font-medium text-foreground"
        >
          Fallback язык
        </label>
        <Select
          value={meta.defaultLocale}
          onValueChange={(val) => setMeta({ defaultLocale: val })}
        >
          <SelectTrigger
            id="multilang-section-fallback"
            variant="outlined"
            className={step4SelectTriggerClass}
          >
            <SelectValue placeholder="Выберите язык" />
          </SelectTrigger>
          <SelectContent>
            {locales.map((loc) => (
              <SelectItem key={loc.code} value={loc.code}>
                {loc.code.toUpperCase()}/{loc.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
