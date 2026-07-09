import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import {
  PREVIEW_DEFAULT_WHATS_NEW_RELEASE,
  PREVIEW_DEFAULT_WHATS_NEW_VERSION,
  previewDefaultDescription,
} from "@/components/pwa/create/phone-preview/preview-defaults";

export function WhatsNewSection() {
  const { step4, setStep4 } = usePwaCreateStore();
  const wn = step4.appstore.whatsNew;

  function patch(fields: Partial<typeof wn>) {
    setStep4({
      appstore: {
        ...step4.appstore,
        whatsNew: { ...wn, ...fields },
      },
    });
  }

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <h3 className="text-xl font-semibold text-foreground">What's New</h3>
        <span className="rounded-lg border border-input px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
          Опционально
        </span>
        <Switch
          checked={wn.enabled}
          onCheckedChange={(v) => patch({ enabled: v })}
          className="ml-auto"
        />
      </div>

      {wn.enabled && (
        <>
          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-sm font-medium text-foreground">
                Версия
              </span>
              <Input
                placeholder={PREVIEW_DEFAULT_WHATS_NEW_VERSION}
                value={wn.version}
                onChange={(e) => patch({ version: e.target.value })}
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-sm font-medium text-foreground">
                Дата релиза
              </span>
              <Input
                placeholder={PREVIEW_DEFAULT_WHATS_NEW_RELEASE}
                value={wn.releaseDate}
                onChange={(e) => patch({ releaseDate: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">
              Текст блока
            </span>
            <Textarea
              variant="outlined"
              placeholder={previewDefaultDescription()}
              value={wn.text}
              onChange={(e) => patch({ text: e.target.value })}
            />
          </div>
        </>
      )}
    </div>
  );
}
