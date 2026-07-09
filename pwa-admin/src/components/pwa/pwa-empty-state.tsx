import { LayoutGrid, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { EmptyState } from "@/components/shared/empty-state";
import { PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { cn } from "@/lib/utils";

type PwaEmptyType = "empty" | "filters";

type Props = {
  type: PwaEmptyType;
};

const DESCRIPTION_CONFIG: Record<PwaEmptyType, string> = {
  filters: "Ничего не найдено — попробуйте изменить фильтры",
  empty: "Создайте первую PWA",
};

export function PwaEmptyState({ type }: Props) {
  return (
    <EmptyState
      icon={<LayoutGrid />}
      title="Нет PWA"
      description={DESCRIPTION_CONFIG[type]}
      action={
        type === "empty" ? (
          <Link to="/pwa/create" className={cn(PRIMARY_BTN, "h-9 px-4")}>
            Создать PWA
            <Plus />
          </Link>
        ) : undefined
      }
    />
  );
}
