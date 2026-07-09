import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/kit/button";
import { Textarea } from "@/shared/ui/kit/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/ui/kit/alert-dialog";
import { useBulkImportProxiesMutation } from "../model/mutations";

const PLACEHOLDER = [
  "socks5://user:password@host:port",
  "socks5://host:port",
  "https://user:password@ip:port",
  "https://ip:port...",
].join("\n");

export function BulkImportProxiesDialog() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const mutation = useBulkImportProxiesMutation();

  const linesCount = useMemo(
    () =>
      text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean).length,
    [text],
  );

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setText("");
      }}
    >
      <AlertDialogTrigger asChild>
        <Button variant="secondary" size="default">
          <Plus /> Bulk import
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="p-4 sm:max-w-sm">
        <AlertDialogHeader className="place-items-start text-left">
          <AlertDialogTitle>Bulk import proxies</AlertDialogTitle>
        </AlertDialogHeader>

        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={PLACEHOLDER}
          className={cn("min-h-[110px] resize-none bg-white")}
        />

        <div className="text-xs text-muted-foreground">Lines: {linesCount || "—"}</div>

        <AlertDialogFooter className="mt-2">
          <AlertDialogCancel variant="secondary" disabled={mutation.isPending}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant="default"
            className={cn((!text.trim() || mutation.isPending) && "pointer-events-none opacity-60")}
            disabled={!text.trim() || mutation.isPending}
            onClick={async (e) => {
              e.preventDefault();
              if (!text.trim()) return;
              await mutation.mutateAsync({ text });
              setOpen(false);
            }}
          >
            {mutation.isPending ? "Adding…" : "Add"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
