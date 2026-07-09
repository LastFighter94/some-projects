import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { OUTLINE_BTN, PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useBuyDomain } from "@/hooks/use-buy-domain";

function parseName(domain: string) {
  return domain.split(".")[0];
}

function parseZone(domain: string) {
  const i = domain.indexOf(".");
  return i >= 0 ? domain.slice(i) : "";
}

function formatPrice(priceCents: number, currency: string) {
  const symbol = currency === "USD" ? "$" : currency;
  return `${symbol}${priceCents / 100} / год`;
}

function formatPeriodYears(years: number): string {
  if (!Number.isFinite(years) || years < 1) return "—";
  const mod100 = years % 100;
  const mod10 = years % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${years} лет`;
  if (mod10 === 1) return `${years} год`;
  if (mod10 >= 2 && mod10 <= 4) return `${years} года`;
  return `${years} лет`;
}

export function ModeBuy() {
  const { step1, setStep1 } = usePwaCreateStore();
  const { accounts, accountsLoading, searching, buying, search, buy, cancel } =
    useBuyDomain();

  const selected = step1.buyResults.find(
    (r) => r.domain === step1.buySelectedName,
  );
  const cfLabel =
    step1.buyCfAccountId != null
      ? (accounts.find((a) => a.id === step1.buyCfAccountId)?.label ?? "System")
      : "System";

  const canBuy = !!step1.buySelectedName && selected?.available;

  return (
    <div className="flex items-start gap-2">
      {/* Left column */}
      <div className="flex w-[600px] flex-col gap-4">
        {/* Search card */}
        <div className="rounded-xl border border-input bg-background p-5 shadow-sm">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold text-foreground">
              Поиск домена
            </h3>
            <div className="flex items-center gap-2">
              <Input
                placeholder="HotCasino"
                value={step1.buyQuery}
                onChange={(e) => setStep1({ buyQuery: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && search()}
                className="flex-1"
              />
              <button
                type="button"
                disabled={searching || !step1.buyQuery.trim()}
                onClick={search}
                className={cn(
                  OUTLINE_BTN,
                  searching && "cursor-wait opacity-70",
                )}
              >
                {searching ? "Поиск..." : "Подобрать"}
              </button>
            </div>
            <p className="text-base text-muted-foreground">
              Введите название без зоны — мы подберём доступные варианты
            </p>
          </div>
        </div>

        {/* Results card */}
        {step1.buyResults.length > 0 && (
          <div className="rounded-xl border border-input bg-background p-5 shadow-sm">
            <div className="flex flex-col gap-[30px]">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-semibold text-foreground">
                  Результаты поиска
                </h3>
                <p className="text-base text-muted-foreground">
                  Найдено {step1.buyResults.length} вариантов для «
                  {step1.buyQuery}»
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {step1.buyResults.map((result) => {
                  const isSelected = step1.buySelectedName === result.domain;
                  const isAvailable = result.available;

                  return (
                    <button
                      key={result.domain}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() =>
                        isAvailable &&
                        setStep1({ buySelectedName: result.domain })
                      }
                      className={cn(
                        "flex h-9 w-full items-center rounded-[8px] border px-3 shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-colors",
                        isSelected
                          ? "border-2 border-primary bg-muted"
                          : "border-input bg-background hover:bg-muted/50",
                        !isAvailable && "cursor-not-allowed opacity-60",
                      )}
                    >
                      <span className="mr-3 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-input bg-background shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                        {isSelected && (
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        )}
                      </span>
                      <div className="flex flex-1 items-start">
                        <span className="text-left min-w-[115px] text-base text-foreground">
                          {result.domain}
                        </span>
                        {isAvailable ? (
                          <span className="mx-3 rounded-[8px] border border-success-border bg-success-foreground px-2 py-0.5 text-xs font-medium text-success">
                            Свободен
                          </span>
                        ) : (
                          <span className="mx-3 rounded-[8px] border border-destructive/30 bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                            Занят
                          </span>
                        )}
                      </div>

                      <span className="text-base text-foreground">
                        {formatPrice(result.price_cents, result.currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* CF account card */}
        <div className="rounded-xl border border-input bg-background p-5 shadow-sm">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold text-foreground">
              Подключение
            </h3>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-foreground">
                Аккаунт Cloudflare
              </span>
              <Select
                disabled={accountsLoading}
                value={
                  step1.buyCfAccountId !== null
                    ? String(step1.buyCfAccountId)
                    : ""
                }
                onValueChange={(val) =>
                  setStep1({ buyCfAccountId: Number(val) })
                }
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
                После покупки домен автоматически привяжется через Cloudflare
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary card */}
      <div className="flex w-[194px] shrink-0 flex-col gap-3 rounded-[14px] border border-input bg-background p-3">
        <h4 className="text-xl font-medium text-foreground">Итог</h4>
        <Separator />
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-base text-foreground">Домен</span>
            <span className="text-base text-foreground">
              {step1.buySelectedName ? parseName(step1.buySelectedName) : "—"}
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-base text-foreground">Зона</span>
            <span className="text-base text-foreground">
              {step1.buySelectedName ? parseZone(step1.buySelectedName) : "—"}
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-base text-foreground">Период</span>
            <span className="text-base text-foreground">
              {formatPeriodYears(step1.buyPeriodYears)}
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-base text-foreground">CF аккаунт</span>
            <span className="text-base text-foreground">{cfLabel}</span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={buying || !canBuy}
            onClick={buy}
            className={cn(
              PRIMARY_BTN,
              "w-full justify-center",
              buying && "cursor-wait opacity-70",
            )}
          >
            {buying ? "Покупка..." : "Купить домен"}
          </button>
          <button
            type="button"
            disabled={buying}
            onClick={cancel}
            className={cn(OUTLINE_BTN, "w-full justify-center")}
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}
