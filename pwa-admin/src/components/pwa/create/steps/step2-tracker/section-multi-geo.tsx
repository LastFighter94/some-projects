import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useMultiGeo } from "@/hooks/use-multi-geo";
import { useCountries } from "@/hooks/use-countries";
import { useLocales } from "@/hooks/use-locales";
import { BrowserLanguageField } from "./browser-language-field";

export function SectionMultiGeo() {
  const { step2, setStep2 } = usePwaCreateStore();
  const { addGeoRule, updateGeoRule, removeGeoRule } = useMultiGeo();
  const { countries } = useCountries();
  const { locales } = useLocales();

  return (
    <div className="flex w-[600px] flex-col gap-5 mt-[14px] rounded-xl border border-input bg-background pt-5 px-4 pb-4 shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-foreground">Мульти-ГЕО</h3>
          <Switch
            checked={step2.multiGeoEnabled}
            onCheckedChange={(checked) =>
              setStep2({ multiGeoEnabled: checked })
            }
          />
        </div>
        <p className="text-base text-muted-foreground">
          Домен - это адрес по которому открывается ваша PWA
        </p>
      </div>

      {step2.multiGeoEnabled && (
        <>
          <div className="flex flex-col gap-3">
            {step2.geoRules.map((rule, index) => (
              <div key={index} className="flex items-center gap-2">
                <Select
                  value={rule.geo}
                  onValueChange={(val) => updateGeoRule(index, { geo: val })}
                >
                  <SelectTrigger
                    size="sm"
                    className="w-[180px] rounded-[8px] border border-input bg-background px-3 shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.code}/{c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  placeholder="https://www.offer-link.com/?geo=/bit"
                  value={rule.target_url}
                  onChange={(e) =>
                    updateGeoRule(index, { target_url: e.target.value })
                  }
                  className="flex-1"
                />

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeGeoRule(index)}
                  className="size-9 shrink-0 rounded-[8px] shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
                >
                  <X className="size-4" />
                </Button>
              </div>
            ))}

            <Button
              type="button"
              onClick={addGeoRule}
              className="h-9 w-full rounded-[10px] shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
            >
              + Добавить ГЕО
            </Button>
          </div>

          <BrowserLanguageField locales={locales} />
        </>
      )}
    </div>
  );
}
