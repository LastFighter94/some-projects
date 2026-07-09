import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { PREVIEW_DEFAULT_PUBLISHER } from "@/components/pwa/create/phone-preview/preview-defaults";

const STANDARD_FIELDS: { key: string; placeholder: string }[] = [
  { key: "Провайдер", placeholder: PREVIEW_DEFAULT_PUBLISHER },
  { key: "Размер", placeholder: "" },
  { key: "Язык", placeholder: "" },
];
const STANDARD_COUNT = STANDARD_FIELDS.length;

export function InformationSection() {
  const { step4, setStep4 } = usePwaCreateStore();
  const info = step4.appstore.information;

  function patch(fields: Partial<typeof info>) {
    setStep4({
      appstore: { ...step4.appstore, information: { ...info, ...fields } },
    });
  }

  function patchRow(
    index: number,
    fields: Partial<{ key: string; value: string }>,
  ) {
    patch({
      rows: info.rows.map((r, i) => (i === index ? { ...r, ...fields } : r)),
    });
  }

  function addRow() {
    const nextUid =
      info.rows.length === 0 ? 0 : Math.max(...info.rows.map((r) => r.uid)) + 1;
    patch({ rows: [...info.rows, { uid: nextUid, key: "", value: "" }] });
  }

  function removeRow(index: number) {
    patch({ rows: info.rows.filter((_, i) => i !== index) });
  }

  const customRows = info.rows.slice(STANDARD_COUNT);

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-semibold text-foreground">Information</h3>
          <span className="rounded-lg border border-input px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
            Опционально
          </span>
          <Switch
            checked={info.enabled}
            onCheckedChange={(v) => patch({ enabled: v })}
            className="ml-auto"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Стандартные строки + возможность добавить свои
        </p>
      </div>

      {info.enabled && (
        <>
          <div className="flex flex-col gap-3">
            {STANDARD_FIELDS.map((field, i) => (
              <div key={field.key} className="flex gap-3">
                <Input
                  readOnly
                  value={field.key}
                  className="flex-1 cursor-default text-muted-foreground"
                />
                <Input
                  placeholder={field.placeholder}
                  value={info.rows[i]?.value ?? ""}
                  onChange={(e) => patchRow(i, { value: e.target.value })}
                  className="flex-1"
                />
              </div>
            ))}
          </div>

          <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

          {customRows.length > 0 && (
            <div className="flex flex-col gap-3">
              {customRows.map((row, ci) => {
                const i = STANDARD_COUNT + ci;
                return (
                  <div key={row.uid} className="flex gap-3">
                    <Input
                      placeholder="Свое поле"
                      value={row.key}
                      onChange={(e) => patchRow(i, { key: e.target.value })}
                      className="flex-1"
                    />
                    <Input
                      placeholder="Информация от пользователя"
                      value={row.value}
                      onChange={(e) => patchRow(i, { value: e.target.value })}
                      className="flex-1"
                    />
                    <button
                      type="button"
                      aria-label="Удалить поле"
                      onClick={() => removeRow(i)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-input bg-background shadow-xs hover:bg-muted"
                    >
                      <Trash2 className="size-3 text-destructive" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={addRow}
            className="flex h-9 w-full items-center justify-center rounded-[10px] bg-primary text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90"
          >
            + Добавить своё поле
          </button>
        </>
      )}
    </div>
  );
}
