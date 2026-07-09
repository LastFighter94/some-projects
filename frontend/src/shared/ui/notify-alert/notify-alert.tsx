import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/kit/alert";
import { type NotifyItem, useNotifyStore } from "@/shared/model/notify.store";
import { cn } from "@/shared/lib/utils";

const AUTO_CLOSE_MS = 3000;
const EXIT_MS = 180;

export function NotifyAlert() {
  const notifications = useNotifyStore((s) => s.notifications);
  const remove = useNotifyStore((s) => s.remove);

  if (!notifications.length) return null;

  return (
    <div className="fixed right-6 top-6 z-50 w-[360px] pointer-events-none">
      <div className="flex flex-col gap-2">
        {notifications.map((item) => (
          <NotifyAlertItem key={item.id} item={item} onRemove={remove} />
        ))}
      </div>
    </div>
  );
}

type NotifyAlertItemProps = {
  item: NotifyItem;
  onRemove: (id: string) => void;
};

function NotifyAlertItem({ item, onRemove }: NotifyAlertItemProps) {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const autoCloseId = window.setTimeout(() => {
      setIsClosing(true);
      window.setTimeout(() => onRemove(item.id), EXIT_MS);
    }, AUTO_CLOSE_MS);

    return () => window.clearTimeout(autoCloseId);
  }, [item.id, onRemove]);

  return (
    <div
      className={cn(
        "pointer-events-auto transition-all duration-200 ease-out",
        isClosing
          ? "animate-out fade-out slide-out-to-top-2"
          : "animate-in fade-in slide-in-from-top-2",
      )}
      onClick={() => {
        setIsClosing(true);
        window.setTimeout(() => onRemove(item.id), EXIT_MS);
      }}
      role="status"
      aria-live="polite"
    >
      <Alert variant="default" className={cn(item.type === "success" ? "" : "border-destructive")}>
        {item.title ? <AlertTitle>{item.title}</AlertTitle> : null}
        <AlertDescription className="whitespace-pre-line">{item.message}</AlertDescription>
      </Alert>
    </div>
  );
}
