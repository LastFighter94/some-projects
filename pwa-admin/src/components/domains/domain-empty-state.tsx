import { Globe, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { EmptyState } from "@/components/shared/empty-state";
import { PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { cn } from "@/lib/utils";

type DomainEmptyType = "empty" | "filters";

type Props = {
  type: DomainEmptyType;
};

const DESCRIPTION_CONFIG: Record<DomainEmptyType, string> = {
  empty: "Создайте первый домен",
  filters: "Ничего не найдено — попробуйте изменить фильтры",
};

export function DomainEmptyState({ type }: Props) {
  return (
    <EmptyState
      icon={<Globe />}
      title="Нет доменов"
      description={DESCRIPTION_CONFIG[type]}
      action={
        type === "empty" ? (
          <Link to="/domains/create" className={cn(PRIMARY_BTN, "h-9 px-4")}>
            Создать домен
            <Plus />
          </Link>
        ) : undefined
      }
    />
  );
}
