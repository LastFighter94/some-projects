import { useEffect } from "react";
import { AlignLeft, Cloud, CreditCard, Link2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { DomainMode } from "@/store/use-pwa-create-store";
import { ModeSelect } from "./mode-select";
import { ModeCloudflare } from "./mode-cloudflare";
import { ModeBuy } from "./mode-buy";
import { ModeSubdomain } from "./mode-subdomain";

type ModeOption = {
  id: DomainMode;
  label: string;
  icon: LucideIcon;
};

const MODES: ModeOption[] = [
  { id: "select", label: "Выбрать из списка", icon: AlignLeft },
  { id: "cloudflare", label: "Добавить через CF", icon: Cloud },
  { id: "buy", label: "Купить домен", icon: CreditCard },
  { id: "subdomain", label: "Субдомен", icon: Link2 },
];

function ModeCard({
  option,
  active,
  onClick,
}: {
  option: ModeOption;
  active: boolean;
  onClick: () => void;
}) {
  const Icon = option.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-[93px] w-[194px] cursor-pointer flex-col gap-[20px] rounded-[14px] bg-card dark:bg-muted p-3 text-left transition-colors",
        active ? "border border-[#4D70FA]" : "border border-transparent",
      )}
    >
      <div className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[#4D70FA]">
        <Icon className="size-[18px] text-white" strokeWidth={2} />
      </div>
      <span className="text-sm/5 text-foreground">{option.label}</span>
    </button>
  );
}

export function Step1Domain({
  hideTitle = false,
  isDomainPage = false,
}: {
  hideTitle?: boolean;
  isDomainPage?: boolean;
}) {
  const { step1, setStep1 } = usePwaCreateStore();
  const mode = step1.mode;

  const visibleModes = isDomainPage
    ? MODES.filter((m) => m.id !== "select")
    : MODES;

  useEffect(() => {
    if (isDomainPage && mode === "select") {
      setStep1({ mode: "cloudflare" });
    }
  }, [isDomainPage, mode, setStep1]);

  return (
    <div className="flex flex-col gap-[26px]">
      {!hideTitle && (
        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl font-semibold text-foreground">
            Шаг 1 - Домен
          </h2>
          <p className="text-base text-[#737373]">
            Выберите домен на котором будет открываться PWA.
            <br />
            Домен должен быть проксирован через Cloudflare.
          </p>
        </div>
      )}

      {/* Mode cards */}
      <div className="flex items-center gap-2">
        {visibleModes.map((option) => (
          <ModeCard
            key={option.id}
            option={option}
            active={mode === option.id}
            onClick={() => setStep1({ mode: option.id })}
          />
        ))}
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-[#E5E5E5] shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      {/* Mode content */}
      {mode === "select" && <ModeSelect />}
      {mode === "cloudflare" && <ModeCloudflare />}
      {mode === "buy" && <ModeBuy />}
      {mode === "subdomain" && <ModeSubdomain />}
    </div>
  );
}
