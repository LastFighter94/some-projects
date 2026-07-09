import { Switch } from "@/components/ui/switch";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";

type AccessibilityKey =
  | "voiceOver"
  | "zoom"
  | "dynamicType"
  | "subtitlesCaptioning";

const ITEMS: { key: AccessibilityKey; label: string }[] = [
  { key: "voiceOver", label: "VoiceOver" },
  { key: "zoom", label: "Zoom" },
  { key: "dynamicType", label: "Dynamic Type" },
  { key: "subtitlesCaptioning", label: "Subtitles & Captioning" },
];

export function AccessibilitySection() {
  const { step4, setStep4 } = usePwaCreateStore();
  const acc = step4.appstore.accessibility;

  function patch(fields: Partial<typeof acc>) {
    setStep4({
      appstore: {
        ...step4.appstore,
        accessibility: { ...acc, ...fields },
      },
    });
  }

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-semibold text-foreground">
            Accessibility
          </h3>
          <span className="rounded-lg border border-input px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
            Опционально
          </span>
          <Switch
            checked={acc.enabled}
            onCheckedChange={(v) => patch({ enabled: v })}
            className="ml-auto"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Отображается в разделе Accessibility на странице приложения в App
          Store
        </p>
      </div>

      {acc.enabled && (
        <div className="flex flex-col gap-3">
          {ITEMS.map(({ key, label }) => (
            <div
              key={key}
              className="flex h-9 items-center rounded-sm border border-input px-3 shadow-xs"
            >
              <span className="text-base text-foreground">{label}</span>
              <Switch
                checked={acc[key]}
                onCheckedChange={(v) => patch({ [key]: v })}
                className="ml-auto"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
