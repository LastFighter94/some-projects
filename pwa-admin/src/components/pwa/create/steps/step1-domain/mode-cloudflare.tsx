import { Link } from "@tanstack/react-router";
import { Copy, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { OUTLINE_BTN, PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useCfDomain } from "@/hooks/use-cf-domain";

export function ModeCloudflare() {
  const { step1, setStep1 } = usePwaCreateStore();
  const { accounts, accountsLoading, loading, submit, recheck, copy, cancel } =
    useCfDomain();

  const isCreated = step1.cfCreatedDomainId !== null;
  const isActive = step1.cfNsStatus === "active";

  return (
    <div className="flex w-[600px] flex-col gap-[30px] rounded-xl border border-input bg-background p-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-xl font-semibold text-foreground">
          Добавьте свой домен
        </h3>
        <p className="text-base text-muted-foreground">
          Домен будет подключен через Cloudflare. После добавления пропишите
          NS-серверы у вашего регистратора.
        </p>
      </div>

      {/* Status pills */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setStep1({ cfNsStatus: "pending_ns" })}
          className={cn(!isActive ? PRIMARY_BTN : OUTLINE_BTN)}
        >
          Ожидает NS
        </button>
        <button
          type="button"
          onClick={() => setStep1({ cfNsStatus: "active" })}
          className={cn(isActive ? PRIMARY_BTN : OUTLINE_BTN)}
        >
          NS подтвержден
        </button>
      </div>

      {/* Domain field */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">Домен</span>
        <Input
          placeholder="hotcasino.com"
          value={step1.cfDomainName}
          disabled={isCreated}
          onChange={(e) => setStep1({ cfDomainName: e.target.value })}
        />
        <span className="text-sm text-muted-foreground">
          Без http:// и слеша в конце
        </span>
      </div>

      {/* CF account field */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">
          Аккаунт Cloudflare
        </span>
        <Select
          disabled={isCreated || accountsLoading}
          value={step1.cfAccountId !== null ? String(step1.cfAccountId) : ""}
          onValueChange={(val) => setStep1({ cfAccountId: Number(val) })}
        >
          <SelectTrigger
            size="sm"
            className="w-full rounded-[8px] border border-input bg-background px-3 shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
          >
            <SelectValue placeholder="System (по умолчанию)" />
          </SelectTrigger>
          <SelectContent>
            {accounts.map((acc) => (
              <SelectItem key={acc.id} value={String(acc.id)}>
                {acc.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          Аккаунты настраиваются в{" "}
          <Link to="/integrations" className="text-primary hover:underline">
            Настройках интеграций
          </Link>
        </span>
      </div>

      {/* Info alert */}
      <div className="rounded-[8px] border border-input bg-muted px-3 py-3">
        <p className="text-base text-primary">
          Для работы системы домен должен быть привязан к Cloudflare. Если
          NS-записи не отображаются или PWA работает некорректно — нажмите
          «Получить NS» чтобы повторно запустить процесс.
        </p>
      </div>

      {/* NS table — visible after domain is created */}
      {isCreated && (
        <div className="overflow-hidden rounded-[8px] border border-input">
          <div className="flex h-10 items-center justify-between border-b border-input bg-muted px-2">
            <span className="text-sm font-medium text-foreground">
              NS-серверы для регистратора
            </span>
            <button
              type="button"
              onClick={recheck}
              disabled={loading}
              className="text-sm text-primary hover:underline disabled:opacity-50"
            >
              Получить NS
            </button>
          </div>

          {step1.cfNsServers.map((ns, i) => (
            <div
              key={ns}
              className={cn(
                "flex h-[49px] items-center justify-between px-2",
                i < step1.cfNsServers.length - 1 && "border-b border-input",
              )}
            >
              <span className="text-sm text-foreground">{ns}</span>
              <button
                type="button"
                onClick={() => copy(ns)}
                className="flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                <Copy className="size-3.5" />
                Копировать
              </button>
            </div>
          ))}

          {isActive && (
            <div className="flex h-[49px] items-center gap-2 border-t border-input px-2">
              <Info className="size-4 shrink-0 text-primary" />
              <span className="text-sm text-primary">
                Домен успешно припаркован на указанные NS
              </span>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          disabled={loading}
          onClick={cancel}
          className={OUTLINE_BTN}
        >
          Отмена
        </button>
        <button
          type="button"
          disabled={loading || isActive || !step1.cfDomainName.trim()}
          onClick={submit}
          className={cn(PRIMARY_BTN, loading && "cursor-wait opacity-70")}
        >
          {isActive
            ? "Домен подтвержден"
            : loading
              ? "Сохранение..."
              : "Сохранить домен"}
        </button>
      </div>
    </div>
  );
}
