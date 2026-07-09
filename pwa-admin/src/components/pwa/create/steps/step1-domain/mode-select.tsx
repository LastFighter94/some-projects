import { RadioGroup } from "radix-ui";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { useDomainList } from "@/hooks/use-domain-list";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";

export function ModeSelect() {
  const selectedDomainId = usePwaCreateStore((s) => s.step1.selectedDomainId);
  const setStep1 = usePwaCreateStore((s) => s.setStep1);
  const { domains, loading } = useDomainList(selectedDomainId);
  const selectedId = selectedDomainId;

  return (
    <div className="w-[600px] overflow-hidden rounded-[8px] border border-input">
      <div className="flex h-10 items-center rounded-t-[8px] border-b border-input bg-muted px-2">
        <span className="text-sm font-medium text-foreground">
          Доступные домены
        </span>
      </div>

      {loading ? (
        <>
          <Skeleton className="mx-2 my-3 h-5 w-48" />
          <Skeleton className="mx-2 mb-3 h-5 w-36" />
        </>
      ) : domains.length === 0 ? (
        <div className="flex h-12 items-center px-2 text-sm text-muted-foreground">
          Нет доступных доменов
        </div>
      ) : (
        <RadioGroup.Root
          value={selectedId !== null ? String(selectedId) : ""}
          onValueChange={(val) => setStep1({ selectedDomainId: Number(val) })}
          className="flex flex-col"
        >
          {domains.map((domain, i) => {
            const isLast = i === domains.length - 1;
            const isSelected = selectedId === domain.id;
            return (
              <RadioGroup.Item
                key={domain.id}
                value={String(domain.id)}
                className={cn(
                  "flex h-[49px] w-full cursor-pointer items-center justify-between px-2 outline-none",
                  !isLast && "border-b border-input",
                )}
              >
                <span className="text-sm text-foreground">{domain.name}</span>
                <div
                  className={cn(
                    "relative flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-background shadow-[0_1px_2px_rgba(0,0,0,0.1)]",
                    isSelected && "border-input",
                  )}
                >
                  <RadioGroup.Indicator>
                    <div className="size-2 rounded-full bg-foreground" />
                  </RadioGroup.Indicator>
                </div>
              </RadioGroup.Item>
            );
          })}
        </RadioGroup.Root>
      )}
    </div>
  );
}
