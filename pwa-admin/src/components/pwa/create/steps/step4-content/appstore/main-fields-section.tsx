import { Input } from "@/components/ui/input";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import {
  PREVIEW_DEFAULT_CATEGORY_POSITION,
  PREVIEW_DEFAULT_WHATS_NEW_VERSION,
} from "@/components/pwa/create/phone-preview/preview-defaults";

export function MainFieldsSection() {
  const { step4, setStep4 } = usePwaCreateStore();
  const appstore = step4.appstore;

  function patch(fields: Partial<typeof appstore>) {
    setStep4({ appstore: { ...appstore, ...fields } });
  }

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">
        Основные поля App Store
      </h3>

      <div className="flex gap-3">
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-foreground">
            Место в категории
          </span>
          <Input
            placeholder={PREVIEW_DEFAULT_CATEGORY_POSITION}
            value={appstore.categoryPosition}
            onChange={(e) => patch({ categoryPosition: e.target.value })}
          />
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-foreground">
            Размер (Size) опц.
          </span>
          <Input
            value={appstore.size}
            onChange={(e) => patch({ size: e.target.value })}
          />
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-foreground">
            Текущая версия опц.
          </span>
          <Input
            placeholder={PREVIEW_DEFAULT_WHATS_NEW_VERSION}
            value={appstore.currentVersion}
            onChange={(e) => patch({ currentVersion: e.target.value })}
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Отображается под названием категории
      </p>
    </div>
  );
}
