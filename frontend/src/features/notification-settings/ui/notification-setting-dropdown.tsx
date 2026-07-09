import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";

type Props = {
  title?: string;
  onSave?: () => void;
  onReset?: () => void;
  resetLabel?: string;
  saveLabel?: string;
  className?: string;
  contentClassName?: string;
  trigger: React.ReactNode;
};

export function NotificationSettingsDropdown({
  title = "Notification settings",
  onSave,
  onReset,
  resetLabel = "Cancel",
  saveLabel = "Save",
  className,
  contentClassName,
  trigger,
}: Props) {
  return (
    /* TODO: discuss design */
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className={cn("w-[420px] p-0", className)}>
        {/* Header */}
        <div className="px-5 py-4">
          <DropdownMenuLabel className="px-0 py-0 text-sm font-semibold">{title}</DropdownMenuLabel>
        </div>

        {/* Body */}
        <div className={cn("max-h-[520px] overflow-auto px-5 pb-4", contentClassName)}>
          <div className="rounded-md border bg-background p-4 text-sm text-muted-foreground">
            In progress
          </div>
        </div>

        {/* Footer */}
        {onReset || onSave ? (
          <div className="flex justify-end gap-2 px-5 py-4">
            {onReset ? (
              <Button type="button" variant="outline" onClick={onReset}>
                {resetLabel}
              </Button>
            ) : null}

            {onSave ? (
              <Button type="button" onClick={onSave}>
                {saveLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
