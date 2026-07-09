import { cn } from "@/shared/lib/utils";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
import { MoreHorizontal } from "lucide-react";
import type { ProxyDto, ProxyHealthStatus } from "@/entities/proxy/model/types";
import { useState } from "react";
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
import {
  useDeleteProxyMutation,
  useToggleProxyEnabledMutation,
} from "@/features/proxy-actions/model/mutations";
import { Switch } from "@/shared/ui/kit/switch";

function checkerStatusMeta(status: ProxyHealthStatus | null | undefined): {
  label: string;
  dotClass: string;
} {
  const s = status ?? "";
  switch (s) {
    case "working":
      return { label: "Working", dotClass: "bg-green-500" };
    case "not_working":
      return { label: "Not working", dotClass: "bg-red-500" };
    case "error":
      return { label: "Error", dotClass: "bg-amber-500" };
    case "pending":
      return { label: "Checking…", dotClass: "bg-slate-400" };
    default:
      return {
        label: s ? s : "Unknown",
        dotClass: "bg-muted-foreground",
      };
  }
}

function CheckerStatusCell({ row }: { row: ProxyDto }) {
  const { label, dotClass } = checkerStatusMeta(row.status);
  const titleParts: string[] = [];
  if (row.last_error?.trim()) titleParts.push(row.last_error.trim());
  if (row.last_used_at) titleParts.push(`Last used: ${row.last_used_at}`);
  const title = titleParts.length > 0 ? titleParts.join("\n\n") : undefined;

  return (
    <div className="flex items-center gap-2 min-w-0" title={title}>
      <span
        className={cn(
          "inline-block size-2 min-h-2 min-w-2 shrink-0 flex-none rounded-full",
          dotClass,
        )}
        aria-hidden
      />
      <span className="text-sm truncate">{label}</span>
    </div>
  );
}

function ActionsCell({ row }: { row: ProxyDto }) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const toggleMutation = useToggleProxyEnabledMutation();
  const deleteMutation = useDeleteProxyMutation();

  return (
    <>
      <div className="flex items-center justify-end gap-2">
        <Switch
          size="default"
          checked={row.enabled}
          disabled={toggleMutation.isPending || deleteMutation.isPending}
          onCheckedChange={async (enabled) => {
            if (enabled === row.enabled) return;
            await toggleMutation.mutateAsync({ id: row.id, enabled });
          }}
          aria-label={row.enabled ? "Disable proxy" : "Enable proxy"}
        />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground"
              aria-label="Actions"
              disabled={toggleMutation.isPending || deleteMutation.isPending}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" sideOffset={8}>
            <DropdownMenuItem
              variant="destructive"
              onSelect={(e) => {
                e.preventDefault();
                setIsConfirmOpen(true);
              }}
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete proxy?</AlertDialogTitle>
            <AlertDialogDescription>
              {row.protocol}://{row.host}:{row.port} will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deleteMutation.isPending}
              onClick={async (e) => {
                e.preventDefault();
                await deleteMutation.mutateAsync({ id: row.id });
                setIsConfirmOpen(false);
              }}
            >
              {deleteMutation.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export function ProxySettingsTable({
  items,
  isLoading,
}: {
  items: ProxyDto[];
  isLoading?: boolean;
}) {
  return (
    <Card className="flex-1 min-h-0 py-0 gap-0">
      <CardContent className="p-0 h-full min-h-0">
        <div className="h-full min-h-0 overflow-auto rounded-xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4">Host</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Check</TableHead>
                <TableHead className="w-14 px-2 text-right" />
              </TableRow>
            </TableHeader>

            <TableBody className="border-t">
              {isLoading ? (
                <TableRow>
                  <TableCell className="px-4 py-3 text-sm text-muted-foreground" colSpan={4}>
                    Loading…
                  </TableCell>
                </TableRow>
              ) : items.length === 0 ? (
                <TableRow>
                  <TableCell className="px-4 py-3 text-sm text-muted-foreground" colSpan={4}>
                    No proxies
                  </TableCell>
                </TableRow>
              ) : (
                items.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="px-4 py-3 text-sm">
                      {row.host}:{row.port}
                    </TableCell>
                    <TableCell className="py-3 text-sm">{row.protocol}</TableCell>
                    <TableCell className="py-3">
                      <CheckerStatusCell row={row} />
                    </TableCell>
                    <TableCell className="w-14 px-2 py-2 text-right">
                      <ActionsCell row={row} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
