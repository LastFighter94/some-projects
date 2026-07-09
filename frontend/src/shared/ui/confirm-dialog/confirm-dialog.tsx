import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/kit/button";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/ui/kit/alert-dialog";

type Props = {
  // visibility (controlled)
  open: boolean;
  onOpenChange: (open: boolean) => void;

  // trigger button
  triggerLabel: React.ReactNode;
  triggerVariant?: React.ComponentProps<typeof Button>["variant"];
  triggerDisabled?: boolean;
  buttonClassName?: string;

  // dialog content
  header: React.ReactNode;
  description?: React.ReactNode;

  // actions
  cancelAction?: React.ReactNode; // label
  submitAction: React.ReactNode; // label
  isSubmitting?: boolean;
  onSubmit: () => Promise<void> | void;

  // optional styling
  contentClassName?: string;
};

export function ConfirmDialog({
  open,
  onOpenChange,

  triggerLabel,
  triggerVariant = "default",
  triggerDisabled,
  buttonClassName,

  header,
  description,

  cancelAction = "Отмена",
  submitAction,
  isSubmitting,
  onSubmit,

  contentClassName,
}: Props) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild>
        <Button
          variant={triggerVariant}
          disabled={triggerDisabled || isSubmitting}
          className={buttonClassName}
        >
          {triggerLabel}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className={cn(contentClassName)}>
        <AlertDialogHeader>
          <AlertDialogTitle>{header}</AlertDialogTitle>
          {description ? <AlertDialogDescription>{description}</AlertDialogDescription> : null}
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isSubmitting}>{cancelAction}</AlertDialogCancel>

          <AlertDialogAction
            disabled={isSubmitting}
            onClick={async (e) => {
              e.preventDefault();
              await onSubmit();
              onOpenChange(false);
            }}
          >
            {isSubmitting ? "..." : submitAction}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
