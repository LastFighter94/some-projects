import { Bell, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { EmptyState } from "@/components/shared/empty-state";
import { PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { cn } from "@/lib/utils";

type TEmpty = "filters" | "empty";

type Props = {
  type: TEmpty;
};

const DESCRIPTION_CONFIG: Record<TEmpty, string> = {
  filters: "Ничего не найдено — попробуйте изменить фильтры",
  empty:
    "Создайте первую Push-рассылку — выберите тип, настройте контент и аудиторию",
};

export function PushEmptyState({ type }: Props) {
  return (
    <EmptyState
      icon={<Bell />}
      title="Нет рассылок"
      description={DESCRIPTION_CONFIG[type]}
      action={
        type === "empty" && (
          <Link to="/push/create" className={cn(PRIMARY_BTN, "h-9 px-4")}>
            Создать рассылку
            <Plus />
          </Link>
        )
      }
    />
  );
}
