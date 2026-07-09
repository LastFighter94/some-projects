import { Switch } from "@/components/ui/switch";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";

export function SectionUaBlacklist() {
  const { step2, setStep2 } = usePwaCreateStore();

  return (
    <div className="flex w-[600px] items-center justify-between rounded-xl border border-input bg-background py-5 px-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">
        Черный список User Agent
      </h3>
      <Switch
        checked={step2.uaBlacklistEnabled}
        onCheckedChange={(checked) => setStep2({ uaBlacklistEnabled: checked })}
      />
    </div>
  );
}
