import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Pwa } from "@/api/pwas";
import { makePwaCode } from "@/lib/pwa-data";
import { OUTLINE_BTN } from "@/components/pwa/pwa-outline-btn";

const formatDetailDate = (iso: string) =>
  new Date(iso).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

function Switch({
  checked,
  loading,
  onChange,
}: {
  checked: boolean;
  loading?: boolean;
  onChange: (v: boolean) => void;
}) {
  const handleClick = () => {
    if (loading) return;
    onChange(!checked);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-busy={loading}
      onClick={handleClick}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
        loading ? "cursor-wait opacity-70" : "cursor-pointer",
        checked ? "bg-primary" : "bg-input",
      )}
    >
      <span
        className={cn(
          "inline-block size-5 transform rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-[22px]" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

export function PwaDetailTitle({
  pwa,
  pwaId,
  editing = false,
  onStatusChange,
  statusLoading,
}: {
  pwa: Pwa;
  pwaId: number;
  editing?: boolean;
  onStatusChange?: (active: boolean) => Promise<boolean>;
  statusLoading?: boolean;
}) {
  const statusActive = pwa.status === "active";
  const [override, setOverride] = React.useState<boolean | null>(null);

  // Show override only while it differs from server state (optimistic UI).
  // When server catches up, fall back to statusActive without needing an effect.
  const active =
    override !== null && override !== statusActive ? override : statusActive;

  const handleToggle = async (next: boolean) => {
    if (!onStatusChange || statusLoading) return;
    const ok = await onStatusChange(next);
    if (!ok) setOverride(null);
    else setOverride(next);
  };

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div
            role="heading"
            aria-level={1}
            className="text-3xl font-bold tracking-tight text-foreground"
          >
            {pwa.name}
          </div>
          {!editing && onStatusChange && (
            <Switch
              checked={active}
              loading={statusLoading}
              onChange={handleToggle}
            />
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          Создана {formatDetailDate(pwa.created_at)} · Изменена{" "}
          {formatDetailDate(pwa.updated_at)} · ID: #{makePwaCode(pwa.id)}
        </p>
      </div>
      {!editing && (
        <Link
          to="/pwa/$pwaId/edit"
          params={{ pwaId: String(pwaId) }}
          className={OUTLINE_BTN}
        >
          <Pencil />
          Изменить PWA
        </Link>
      )}
    </div>
  );
}
