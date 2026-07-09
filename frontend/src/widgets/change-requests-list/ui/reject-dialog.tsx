import { useState } from "react";

import { Button } from "@/shared/ui/kit/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/kit/dialog";
import { Label } from "@/shared/ui/kit/label";
import { Textarea } from "@/shared/ui/kit/textarea";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (note: string) => void;
  isPending: boolean;
  title?: string;
};

export function RejectDialog({
  open,
  onOpenChange,
  onConfirm,
  isPending,
  title = "Reject change request",
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open ? (
          <RejectForm
            onCancel={() => onOpenChange(false)}
            onConfirm={onConfirm}
            isPending={isPending}
            title={title}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

type FormProps = {
  onCancel: () => void;
  onConfirm: (note: string) => void;
  isPending: boolean;
  title: string;
};

function RejectForm({ onCancel, onConfirm, isPending, title }: FormProps) {
  const [note, setNote] = useState<string>("");

  return (
    <>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>
          Optional note will be saved with the decision so the author can see why.
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="reject-note">Note (optional)</Label>
        <Textarea
          id="reject-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. lowering 5000 is too aggressive — try 2000"
          disabled={isPending}
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={() => onConfirm(note.trim())}
          disabled={isPending}
        >
          {isPending ? "Rejecting..." : "Reject"}
        </Button>
      </DialogFooter>
    </>
  );
}
