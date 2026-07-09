import { useCallback, useEffect, useState } from "react";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button";
import { Input } from "@/shared/ui/kit/input";
import { Switch } from "@/shared/ui/kit/switch";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog/confirm-dialog";
import { Loader } from "@/shared/ui/loader/loader";
import { fmtDateTime } from "@/shared/lib/format/date";
import { Plus, Trash2 } from "lucide-react";
import {
  getRecipients,
  addRecipient,
  updateRecipient,
  deleteRecipient,
  type RecipientDto,
} from "@/entities/monitoring/model/recipients.api";

export function RecipientsSettings() {
  const [recipients, setRecipients] = useState<RecipientDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newChatId, setNewChatId] = useState("");
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<RecipientDto | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    getRecipients()
      .then((data) => {
        setRecipients(data ?? []);
        setError(null);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleAdd = async () => {
    const chatId = Number(newChatId);
    if (!Number.isFinite(chatId) || chatId <= 0) return;
    setAdding(true);
    try {
      const created = await addRecipient({
        chat_id: chatId,
        name: newName.trim() || undefined,
      });
      setRecipients((prev) => [...prev, created]);
      setNewChatId("");
      setNewName("");
    } catch (e) {
      console.error(e);
    } finally {
      setAdding(false);
    }
  };

  const handleToggle = async (r: RecipientDto) => {
    try {
      const updated = await updateRecipient(r.id, { active: !r.active });
      setRecipients((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteRecipient(deleteTarget.id);
      setRecipients((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (e) {
      console.error(e);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader />
      </div>
    );
  }

  if (error) {
    return <div className="text-destructive p-4">{error}</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      <Card className="rounded-md overflow-hidden pt-0 gap-0">
        <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b">
          <h2 className="text-base font-semibold leading-none">Telegram notification recipients</h2>
        </div>

        <CardContent className="px-4 py-4">
          {recipients.length === 0 && (
            <div className="text-muted-foreground text-sm mb-4">No recipients</div>
          )}

          {recipients.length > 0 && (
            <div className="grid gap-2 mb-4">
              <div className="grid grid-cols-[1fr_1fr_100px_180px_48px] gap-3 text-xs text-muted-foreground font-medium uppercase tracking-wide px-1">
                <span>Name</span>
                <span>Chat ID</span>
                <span>Active</span>
                <span>Created</span>
                <span />
              </div>

              {recipients.map((r) => (
                <div
                  key={r.id}
                  className="grid grid-cols-[1fr_1fr_100px_180px_48px] gap-3 items-center rounded-md border px-3 py-2 text-sm"
                >
                  <span className="truncate">{r.name || "—"}</span>
                  <span className="font-mono text-xs">{r.chat_id}</span>
                  <Switch checked={r.active} onCheckedChange={() => void handleToggle(r)} />
                  <span className="text-muted-foreground text-xs">{fmtDateTime(r.created_at)}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(r)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-end gap-3 pt-2 border-t">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground">Chat ID</label>
              <Input
                type="number"
                placeholder="123456789"
                value={newChatId}
                onChange={(e) => setNewChatId(e.target.value)}
                className="w-[180px]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground">Name (optional)</label>
              <Input
                placeholder="John"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-[200px]"
              />
            </div>
            <Button onClick={() => void handleAdd()} disabled={adding || !newChatId}>
              <Plus className="h-4 w-4 mr-1" />
              {adding ? "Adding..." : "Add"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        triggerLabel=""
        triggerVariant="destructive"
        buttonClassName="hidden"
        header="Delete recipient?"
        description={
          <>
            Recipient{" "}
            <span className="font-medium">
              {deleteTarget?.name || deleteTarget?.chat_id || "—"}
            </span>{" "}
            will be removed from notifications.
          </>
        }
        cancelAction="Cancel"
        submitAction={deleting ? "Deleting..." : "Delete"}
        isSubmitting={deleting}
        onSubmit={handleDelete}
      />
    </div>
  );
}
