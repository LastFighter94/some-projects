import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { GeoRuleInput } from "@/api/pwas";

const DEFAULT_GEO = "RU";

export function useMultiGeo() {
  const { step2, setStep2 } = usePwaCreateStore();

  function addGeoRule() {
    const rule: GeoRuleInput = {
      geo: DEFAULT_GEO,
      target_url: "",
      sort_order: step2.geoRules.length,
    };
    setStep2({ geoRules: [...step2.geoRules, rule] });
  }

  function updateGeoRule(index: number, patch: Partial<GeoRuleInput>) {
    setStep2({
      geoRules: step2.geoRules.map((rule, i) =>
        i === index ? { ...rule, ...patch } : rule,
      ),
    });
  }

  function removeGeoRule(index: number) {
    setStep2({
      geoRules: step2.geoRules
        .filter((_, i) => i !== index)
        .map((rule, i) => ({ ...rule, sort_order: i })),
    });
  }

  return { addGeoRule, updateGeoRule, removeGeoRule };
}
