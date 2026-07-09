import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { Locale } from "@/hooks/use-locales";

export function BrowserLanguageField({ locales }: { locales: Locale[] }) {
  const { meta, setMeta } = usePwaCreateStore();

  return (
    <label className="flex items-center gap-3">
      <Checkbox
        checked={meta.useBrowserLanguage}
        onCheckedChange={(checked) =>
          setMeta({ useBrowserLanguage: checked === true })
        }
        className="rounded-[6px]"
      />
      <span className="text-sm font-medium text-foreground">
        Использовать язык баузера +
      </span>
      <Select
        value={meta.defaultLocale}
        onValueChange={(val) => setMeta({ defaultLocale: val })}
      >
        <SelectTrigger
          size="sm"
          className="w-[180px] rounded-[8px] border border-input bg-background px-3 shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {locales.map((loc) => (
            <SelectItem key={loc.code} value={loc.code}>
              {loc.code.toUpperCase()}/{loc.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}
