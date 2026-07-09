import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ChevronLeft, Plus, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  OUTLINE_BTN,
  OUTLINE_TRASH_BTN,
  PRIMARY_BTN,
} from "@/components/pwa/pwa-outline-btn";
import { AppPage } from "@/components/layout/AppPage";
import type { SortOrder } from "@/components/ui/list-table";
import { ListTable } from "@/components/ui/list-table";
import { PwaToolbar } from "@/components/pwa/pwa-toolbar";
import { PwaEmptyState } from "@/components/pwa/pwa-empty-state";
import { PwaTrashView } from "@/components/pwa/pwa-trash-view";
import { PwaTrashConfirmModal } from "@/components/pwa/modals/pwa-trash-confirm-modal";
import { PwaDuplicateConfirmModal } from "@/components/pwa/modals/pwa-duplicate-confirm-modal";
import { createPwaColumns } from "@/components/pwa/pwa-columns";
import { createPwaTrashColumns } from "@/components/pwa/pwa-trash-columns";
import { usePwasStore } from "@/store/use-pwas-store";
import { usePwaTrash } from "@/hooks/use-pwa-trash";
import { usePwaDuplicate } from "@/hooks/use-pwa-duplicate";
import { useTags } from "@/hooks/use-tags";
import type { PwaStatus } from "@/api/pwas";

export const Route = createFileRoute("/_app/pwa")({
  component: PwaPage,
  staticData: {
    breadcrumbs: [{ label: "PWA list" }],
  },
});

function PwaPage() {
  const store = usePwasStore();
  const trash = usePwaTrash();
  const dup = usePwaDuplicate();
  const tags = useTags();

  const [tab, setTab] = React.useState<"list" | "trash">("list");
  const [pendingDelete, setPendingDelete] = React.useState<{
    id: number;
    name: string;
  } | null>(null);
  const [pendingDuplicate, setPendingDuplicate] = React.useState<{
    id: number;
    name: string;
  } | null>(null);

  // Local state for search: input stays responsive, store updated only on debounce commit
  const [searchQuery, setSearchQuery] = React.useState("");
  const [trashSearchQuery, setTrashSearchQuery] = React.useState("");
  const searchTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const trashSearchTimer =
    React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => {
    store.fetch();
    trash.fetchTrash();
    return () => {
      clearTimeout(searchTimer.current);
      clearTimeout(trashSearchTimer.current);
    };
  }, []);

  React.useEffect(() => {
    if (tab === "trash") trash.fetchTrash();
  }, [tab]);

  const trashColumns = React.useMemo(
    () =>
      createPwaTrashColumns({
        onRestore: (id) => trash.restore(id),
      }),
    [],
  );

  const columns = React.useMemo(
    () =>
      createPwaColumns({
        onDelete: (id, name) => setPendingDelete({ id, name }),
        onDuplicate: (id, name) => setPendingDuplicate({ id, name }),
      }),
    [],
  );

  const handleTrashQuery = React.useCallback((q: string) => {
    setTrashSearchQuery(q);
    clearTimeout(trashSearchTimer.current);
    trashSearchTimer.current = setTimeout(() => {
      trash.setFilters({ q });
      trash.fetchTrash();
    }, 300);
  }, []);

  const handleTrashStatus = React.useCallback((status: string) => {
    trash.setFilters({ status: status as PwaStatus | "all" });
    trash.fetchTrash();
  }, []);

  const handleTrashTag = React.useCallback((tag: string) => {
    trash.setFilters({ tag: tag === "all" ? "" : tag });
    trash.fetchTrash();
  }, []);

  const handleTrashPageChange = React.useCallback((page: number) => {
    trash.setPage(page);
    trash.fetchTrash();
  }, []);

  const handleTrashPerPageChange = React.useCallback((perPage: number) => {
    trash.setPerPage(perPage);
    trash.fetchTrash();
  }, []);

  const handleTrashSortChange = React.useCallback(
    (key: string, order: SortOrder) => {
      trash.setFilters({
        sort: key as "name" | "created_at" | "status" | undefined,
        order,
      });
      trash.fetchTrash();
    },
    [],
  );

  const handleQuery = React.useCallback((q: string) => {
    setSearchQuery(q); // local state — no Zustand, no re-render of PwaPage
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      store.setFilters({ q });
      store.fetch();
    }, 300);
  }, []);

  const handleStatus = React.useCallback((status: string) => {
    store.setFilters({ status: status as PwaStatus | "all" });
    store.fetch();
  }, []);

  const handleTag = React.useCallback((tag: string) => {
    store.setFilters({ tag: tag === "all" ? "" : tag });
    store.fetch();
  }, []);

  const handlePageChange = React.useCallback((page: number) => {
    store.setPage(page);
    store.fetch();
  }, []);

  const handlePerPageChange = React.useCallback((perPage: number) => {
    store.setPerPage(perPage);
    store.fetch();
  }, []);

  const handleSortChange = React.useCallback(
    (key: string, order: SortOrder) => {
      store.setFilters({
        sort: key as "name" | "created_at" | "status" | undefined,
        order,
      });
      store.fetch();
    },
    [],
  );

  const hasActiveFilters =
    store.filters.q !== "" ||
    store.filters.status !== "all" ||
    store.filters.tag !== "";

  const isEmptyAll =
    tab === "list" &&
    !store.loading &&
    store.items.length === 0 &&
    !hasActiveFilters;

  return (
    <AppPage>
      <div className="flex items-start justify-between gap-4 w-full">
        <div className="flex flex-col gap-1">
          <div
            role="heading"
            aria-level={1}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            {tab === "trash" ? "Корзина" : "PWA list"}
          </div>
          <p className="text-sm text-muted-foreground">
            {tab === "trash"
              ? "Тут находятся PWA перемещенные в корзину"
              : "Отсюда вы можете управлять своими PWA"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {tab === "trash" ? (
            <button
              type="button"
              onClick={() => setTab("list")}
              className={OUTLINE_BTN}
            >
              <ChevronLeft />
              Назад к PWA list
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setTab("trash")}
                className={cn(OUTLINE_BTN, OUTLINE_TRASH_BTN)}
              >
                <Trash2 />
                Корзина ({trash.badgeTotal})
              </button>
              <Link to="/pwa/create" className={PRIMARY_BTN}>
                Создать PWA
                <Plus />
              </Link>
            </>
          )}
        </div>
      </div>

      {(trash.error || trash.mutationError) && (
        <div className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" />
          <span className="flex-1">
            {trash.mutationError ?? trash.error?.message}
          </span>
          <button
            type="button"
            onClick={() => trash.clearError()}
            className="shrink-0 opacity-60 hover:opacity-100"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {tab === "trash" ? (
        <PwaTrashView
          columns={trashColumns}
          data={trash.items}
          getRowKey={(row) => row.id}
          loading={trash.loading}
          error={trash.error}
          total={trash.total}
          page={trash.page}
          perPage={trash.perPage}
          sort={trash.filters.sort}
          order={trash.filters.order}
          onPageChange={handleTrashPageChange}
          onPerPageChange={handleTrashPerPageChange}
          onSortChange={handleTrashSortChange}
          toolbar={
            <PwaToolbar
              query={trashSearchQuery}
              onQuery={handleTrashQuery}
              status={trash.filters.status}
              onStatus={handleTrashStatus}
              tag={trash.filters.tag || "all"}
              onTag={handleTrashTag}
              tags={tags}
            />
          }
        />
      ) : (
        <ListTable
          variant="plain"
          columns={columns}
          data={store.items}
          getRowKey={(row) => row.id}
          loading={store.loading}
          error={store.error}
          total={store.total}
          page={store.page}
          perPage={store.perPage}
          sort={store.filters.sort}
          order={store.filters.order}
          onPageChange={handlePageChange}
          onPerPageChange={handlePerPageChange}
          onSortChange={handleSortChange}
          toolbar={
            <PwaToolbar
              query={searchQuery}
              onQuery={handleQuery}
              status={store.filters.status}
              onStatus={handleStatus}
              tag={store.filters.tag || "all"}
              onTag={handleTag}
              tags={tags}
            />
          }
          emptyState={<PwaEmptyState type={isEmptyAll ? "empty" : "filters"} />}
        />
      )}

      <PwaTrashConfirmModal
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        pwaName={pendingDelete?.name ?? ""}
        loading={trash.loading}
        onConfirm={async () => {
          if (!pendingDelete) return;
          await trash.moveToTrash(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
      <PwaDuplicateConfirmModal
        open={pendingDuplicate !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDuplicate(null);
        }}
        pwaName={pendingDuplicate?.name ?? ""}
        loading={dup.loading}
        onConfirm={async () => {
          if (!pendingDuplicate) return;
          const ok = await dup.duplicate(pendingDuplicate.id);
          if (ok) setPendingDuplicate(null);
        }}
      />
    </AppPage>
  );
}
