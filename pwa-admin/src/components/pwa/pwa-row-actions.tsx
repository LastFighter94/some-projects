import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  Copy,
  MoreHorizontal,
  Play,
  ScanLine,
  Square,
  SquarePen,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getPwa, type PwaAggregate, type PwaStatus } from "@/api/pwas";
import { toastError } from "@/lib/toast";
import { usePwaStatusToggle } from "@/hooks/use-pwa-status-toggle";
import {
  OUTLINE_ICON_BTN,
  OUTLINE_TRASH_BTN,
} from "@/components/pwa/pwa-outline-btn";
import { PwaPreviewModal } from "@/components/pwa/modals/pwa-preview-modal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function IconBtn({
  icon: Icon,
  label,
  onClick,
  className,
  disabled,
}: {
  icon: typeof Play;
  label: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(OUTLINE_ICON_BTN, className)}
    >
      <Icon />
    </button>
  );
}

export function PwaRowActions({
  pwaId,
  status,
  onDelete,
  onDuplicate,
}: {
  pwaId: number;
  status: PwaStatus;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewAggregate, setPreviewAggregate] =
    React.useState<PwaAggregate | null>(null);
  const { setStatus, statusLoading } = usePwaStatusToggle(pwaId);

  const statusActive = status === "active";
  const [override, setOverride] = React.useState<boolean | null>(null);
  const active =
    override !== null && override !== statusActive ? override : statusActive;

  const handleStatusToggle = async () => {
    if (statusLoading) return;
    const next = !active;
    const ok = await setStatus(next);
    if (!ok) setOverride(null);
    else setOverride(next);
  };

  const handlePreview = async () => {
    try {
      const aggregate = await getPwa(pwaId);
      setPreviewAggregate(aggregate);
      setPreviewOpen(true);
    } catch (err) {
      toastError(err, "Не удалось загрузить предпросмотр");
    }
  };

  return (
    <>
      <div className="flex items-center justify-end gap-1.5">
        <IconBtn
          icon={active ? Square : Play}
          label={active ? "Стоп" : "Запустить"}
          onClick={handleStatusToggle}
          disabled={statusLoading}
          className={active ? OUTLINE_TRASH_BTN : undefined}
        />
        <IconBtn icon={Activity} label="Статистика" />
        <Link
          to="/pwa/$pwaId"
          params={{ pwaId: String(pwaId) }}
          aria-label="Редактировать"
          className={OUTLINE_ICON_BTN}
        >
          <SquarePen />
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Действия PWA"
              className={cn(
                OUTLINE_ICON_BTN,
                "aria-expanded:bg-[#F9FAFB] dark:aria-expanded:bg-white/5",
              )}
            >
              <MoreHorizontal />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[200px]">
            <DropdownMenuLabel>Действия PWA</DropdownMenuLabel>
            <DropdownMenuItem onSelect={handlePreview}>
              <ScanLine />
              Предпросмотр
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onDuplicate}>
              <Copy />
              Дублировать PWA
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={onDelete}>
              <Trash2 />В корзину
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {previewAggregate ? (
        <PwaPreviewModal
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          aggregate={previewAggregate}
        />
      ) : null}
    </>
  );
}
