import { useState } from "react";
import { TestTube, Trash2 } from "lucide-react";

import {
  useCheckProxiesMutation,
  useDeleteNotWorkingProxiesMutation,
} from "@/features/proxy-actions/model/mutations";
import { AddProxyDialog } from "@/features/proxy-add/ui/AddProxyDialog";
import { BulkImportProxiesDialog } from "@/features/proxy-bulk-import/ui/BulkImportProxiesDialog";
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
} from "@/shared/ui/kit/alert-dialog";
import { Text } from "@/shared/ui/typography/text";

export function ProxySettingsHeader({ total }: { total?: number }) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const checkMutation = useCheckProxiesMutation();
  const deleteMutation = useDeleteNotWorkingProxiesMutation();

  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-[12px]">
        <Text size="xl" weight="semibold">
          Proxies
        </Text>
        <Text size="xl" weight="semibold" variant="muted">
          {total ?? "—"}
        </Text>
      </div>

      <div className="flex flex-wrap justify-end gap-[10px]">
        <Button
          type="button"
          variant="secondary"
          size="default"
          disabled={checkMutation.isPending || deleteMutation.isPending}
          onClick={() => checkMutation.mutate()}
        >
          <TestTube />
          {checkMutation.isPending ? "Checking…" : "Check"}
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="default"
          disabled={checkMutation.isPending || deleteMutation.isPending}
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2 />
          Delete non-working
        </Button>

        <BulkImportProxiesDialog />
        <AddProxyDialog />
      </div>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete non-working proxies?</AlertDialogTitle>
            <AlertDialogDescription>
              All proxies with checker status &quot;not working&quot; will be removed. This cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deleteMutation.isPending}
              onClick={async (e) => {
                e.preventDefault();
                await deleteMutation.mutateAsync();
                setDeleteOpen(false);
              }}
            >
              {deleteMutation.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
