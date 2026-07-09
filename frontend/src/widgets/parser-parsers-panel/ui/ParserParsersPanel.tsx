import { useState } from "react";
import { Trash2, Wrench } from "lucide-react";

import type { ParserDto } from "@/entities/parser/model/types";
import type { ParserLinkFormValues } from "@/features/parser-link/model/types";
import { ParserLinkFormDialog } from "@/features/parser-link/ui/ParserLinkFormDialog";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/kit/card";
import { Switch } from "@/shared/ui/kit/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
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
import { cn } from "@/shared/lib/utils";

type Props = {
  items: ParserDto[];
  isLoading?: boolean;
  onToggle: (id: number, enabled: boolean) => void;
  onDelete: (id: number) => void | Promise<void>;
  onUpdateLink: (id: number, values: ParserLinkFormValues) => void | Promise<void>;
  togglePendingId?: number | null;
  deletePendingId?: number | null;
  updatePending?: boolean;
};

export function ParserParsersPanel({
  items,
  isLoading,
  onToggle,
  onDelete,
  onUpdateLink,
  togglePendingId,
  deletePendingId,
  updatePending = false,
}: Props) {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [editRow, setEditRow] = useState<ParserDto | null>(null);

  const deleteRow = deleteId != null ? items.find((r) => r.id === deleteId) : undefined;

  return (
    <>
      <Card className="flex min-h-0 flex-1 flex-col gap-0 py-0">
        <CardHeader className="border-b py-4">
          <CardTitle className="text-base">Parsers</CardTitle>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 p-0">
          <div className="h-full min-h-0 overflow-auto rounded-xl">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="px-4">Link</TableHead>
                  <TableHead className="w-[1%] whitespace-nowrap px-4 text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="border-t">
                {isLoading ? (
                  <TableRow>
                    <TableCell className="px-4 py-6 text-muted-foreground text-sm" colSpan={2}>
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : items.length === 0 ? (
                  <TableRow>
                    <TableCell className="px-4 py-6 text-muted-foreground text-sm" colSpan={2}>
                      No links yet. Add one using the button above.
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="max-w-0 px-4 py-3">
                        <span
                          className={cn(
                            "block truncate text-sm",
                            !row.start_url.trim() && "text-muted-foreground",
                          )}
                          title={row.start_url || undefined}
                        >
                          {row.start_url.trim() ? row.start_url : "Link to parse"}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-2 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Switch
                            checked={row.enabled}
                            disabled={togglePendingId === row.id}
                            onCheckedChange={(v) => onToggle(row.id, v)}
                            aria-label={row.enabled ? "Disable parser" : "Enable parser"}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground"
                            aria-label="Link settings"
                            disabled={updatePending}
                            onClick={() => setEditRow(row)}
                          >
                            <Wrench className="h-4 w-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-9 w-9 shrink-0 text-muted-foreground hover:text-destructive"
                            aria-label="Delete link"
                            disabled={deletePendingId === row.id}
                            onClick={() => setDeleteId(row.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <ParserLinkFormDialog
        key={editRow ? `edit-${editRow.id}` : "edit-closed"}
        open={editRow != null}
        onOpenChange={(open) => {
          if (!open) setEditRow(null);
        }}
        title="Edit link"
        initialUrl={editRow?.start_url ?? ""}
        initialParseFrequency={editRow?.period_hours ?? 24}
        initialParseDepth={editRow?.depth ?? 1}
        isPending={updatePending}
        onSave={async (values) => {
          if (editRow) await onUpdateLink(editRow.id, values);
        }}
      />

      <AlertDialog open={deleteId != null} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete link?</AlertDialogTitle>
            <AlertDialogDescription className="break-all">
              {deleteRow?.start_url
                ? `The following link will be deleted: ${deleteRow.start_url}`
                : "This link will be deleted."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletePendingId != null}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deletePendingId != null}
              onClick={(e) => {
                e.preventDefault();
                const id = deleteId;
                if (id == null) return;
                void (async () => {
                  try {
                    await Promise.resolve(onDelete(id));
                    setDeleteId(null);
                  } catch (error) {
                    console.error(error);
                  }
                })();
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
