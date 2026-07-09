import { useState } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { OUTLINE_BTN, PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useSubdomain } from "@/hooks/use-subdomain";

export function ModeSubdomain() {
  const { step1, setStep1 } = usePwaCreateStore();
  const { baseDomains, domainsLoading, creating, fullDomain, create, cancel } =
    useSubdomain();

  const [prefixFocused, setPrefixFocused] = useState(false);

  const isReady = !!step1.subPrefix.trim() && !!step1.subBaseDomainId;
  const isDone = !!step1.subCreatedDomainId;

  return (
    <div className="flex w-[600px] flex-col gap-[30px] rounded-xl border border-input bg-background p-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-xl font-semibold text-foreground">
          Добавить субдомен
        </h3>
        <p className="text-base text-muted-foreground">
          Создайте поддомен на базе существующего домена в системе. Базовый
          домен должен быть уже привязан через Cloudflare.
        </p>
      </div>

      {/* Subdomain field */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">Субдомен</span>

        {/* Combined input container */}
        <div
          className={cn(
            "flex h-9 items-center overflow-hidden rounded-[8px] border shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-colors",
            prefixFocused ? "border-ring" : "border-input",
            isDone && "pointer-events-none opacity-50",
          )}
        >
          {/* Prefix input */}
          <input
            type="text"
            placeholder="promo"
            value={step1.subPrefix}
            disabled={isDone}
            onChange={(e) => setStep1({ subPrefix: e.target.value })}
            onFocus={() => setPrefixFocused(true)}
            onBlur={() => setPrefixFocused(false)}
            className="h-full w-1/2 bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
          />

          {/* Dot separator */}
          <span className="select-none text-center border-l light:border-input py-1 px-1 text-sm bg-muted w-6 h-full text-muted-foreground">
            .
          </span>

          {/* Base domain select */}
          <Select
            disabled={isDone || domainsLoading}
            value={
              step1.subBaseDomainId !== null
                ? String(step1.subBaseDomainId)
                : ""
            }
            onValueChange={(val) => setStep1({ subBaseDomainId: Number(val) })}
          >
            <SelectTrigger
              size="sm"
              className="h-full w-1/2 rounded-none border-0 border-l border-input bg-background px-3 shadow-none focus:ring-0"
            >
              <SelectValue placeholder="выберите домен" />
            </SelectTrigger>
            <SelectContent>
              {baseDomains.map((d) => (
                <SelectItem key={d.id} value={String(d.id)}>
                  {d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <span className="text-sm text-muted-foreground">
          Базовый домен должен быть уже добавлен в систему и привязан к
          Cloudflare
        </span>
      </div>

      {/* Preview */}
      {fullDomain && (
        <div className="flex items-center gap-1.5 rounded-[8px] bg-muted px-3 py-2">
          <Info className="size-4 shrink-0 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Итоговый домен:{" "}
            <span className="font-medium text-primary">{fullDomain}</span>
          </span>
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          disabled={creating}
          onClick={cancel}
          className={OUTLINE_BTN}
        >
          Отмена
        </button>
        <button
          type="button"
          disabled={creating || !isReady || isDone}
          onClick={create}
          className={cn(PRIMARY_BTN, creating && "cursor-wait opacity-70")}
        >
          {isDone
            ? "Субдомен создан"
            : creating
              ? "Создание..."
              : "Создать субдомен"}
        </button>
      </div>
    </div>
  );
}
