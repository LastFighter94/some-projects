import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Copy, Eye, Pencil, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { AppPage } from "@/components/layout/AppPage";
import type { Pwa } from "@/api/pwas";
import { getPwa } from "@/api/pwas";
import { PwaDetailTitle } from "@/components/pwa/pwa-detail-title";
import { PwaTrashConfirmModal } from "@/components/pwa/modals/pwa-trash-confirm-modal";
import { PwaDuplicateConfirmModal } from "@/components/pwa/modals/pwa-duplicate-confirm-modal";
import { PwaTagsEditModal } from "@/components/pwa/modals/pwa-tags-edit-modal";
import { PwaPreviewModal } from "@/components/pwa/modals/pwa-preview-modal";
import { PwaStatsCard } from "@/components/pwa/pwa-stats-card";
import { usePwaDetailActions } from "@/hooks/use-pwa-detail-actions";
import {
  OUTLINE_BTN,
  OUTLINE_TRASH_BTN,
} from "@/components/pwa/pwa-outline-btn";

export const Route = createFileRoute("/_app/pwa_/$pwaId")({
  component: PwaDetailPage,
  loader: async ({ params }) => {
    const id = Number(params.pwaId);
    const listCrumb = { label: "PWA list", href: "/pwa" };
    try {
      const aggregate = await getPwa(id);
      if (!aggregate.pwa) {
        return {
          aggregate: null,
          breadcrumbs: [listCrumb, { label: "Не найдено" }],
        };
      }
      return {
        aggregate,
        breadcrumbs: [listCrumb, { label: aggregate.pwa.name }],
      };
    } catch {
      return {
        aggregate: null,
        breadcrumbs: [listCrumb, { label: "Не найдено" }],
      };
    }
  },
});

function PwaDetailPage() {
  const { pwaId } = Route.useParams();
  const { aggregate } = Route.useLoaderData();
  const pwa = aggregate?.pwa;
  const id = Number(pwaId);

  const actions = usePwaDetailActions(id);

  const [trashOpen, setTrashOpen] = React.useState(false);
  const [duplicateOpen, setDuplicateOpen] = React.useState(false);
  const [tagsOpen, setTagsOpen] = React.useState(false);
  const [previewOpen, setPreviewOpen] = React.useState(false);

  return (
    <AppPage
      key={pwaId}
      actions={
        pwa &&
        aggregate && (
          <div className="flex flex-nowrap items-center gap-3">
            <button
              type="button"
              className={OUTLINE_BTN}
              disabled={actions.duplicateLoading}
              onClick={() => setDuplicateOpen(true)}
            >
              <Copy />
              Дублировать PWA
            </button>
            <button
              type="button"
              className={OUTLINE_BTN}
              onClick={() => setPreviewOpen(true)}
            >
              <Eye />
              Предпросмотр
            </button>
            <button
              type="button"
              className={cn(OUTLINE_BTN, OUTLINE_TRASH_BTN)}
              disabled={actions.trashLoading}
              onClick={() => setTrashOpen(true)}
            >
              <Trash2 />В корзину
            </button>
          </div>
        )
      }
    >
      {!pwa || !aggregate ? (
        <NotFound />
      ) : (
        <>
          <PwaDetailTitle
            pwa={pwa}
            pwaId={id}
            onStatusChange={actions.setStatus}
            statusLoading={actions.statusLoading}
          />
          <TagsCard pwa={pwa} onEdit={() => setTagsOpen(true)} />
          <PwaStatsCard pwa={pwa} />
        </>
      )}

      {pwa && aggregate && (
        <>
          <PwaTrashConfirmModal
            open={trashOpen}
            onOpenChange={setTrashOpen}
            pwaName={pwa.name}
            loading={actions.trashLoading}
            onConfirm={async () => {
              const ok = await actions.moveToTrash();
              if (ok) setTrashOpen(false);
            }}
          />
          <PwaDuplicateConfirmModal
            open={duplicateOpen}
            onOpenChange={setDuplicateOpen}
            pwaName={pwa.name}
            loading={actions.duplicateLoading}
            onConfirm={async () => {
              const ok = await actions.duplicate();
              if (ok) setDuplicateOpen(false);
            }}
          />
          <PwaTagsEditModal
            open={tagsOpen}
            onOpenChange={setTagsOpen}
            initialTags={pwa.tags ?? []}
            loading={actions.tagsLoading}
            onSave={async (tags) => {
              const ok = await actions.saveTags(tags);
              if (ok) setTagsOpen(false);
            }}
          />
          <PwaPreviewModal
            open={previewOpen}
            onOpenChange={setPreviewOpen}
            aggregate={aggregate}
          />
        </>
      )}
    </AppPage>
  );
}

function TagsCard({ pwa, onEdit }: { pwa: Pwa; onEdit: () => void }) {
  return (
    <section className="overflow-hidden rounded-lg border border-[#E5E5E5] bg-transparent dark:border-[#222636]">
      <div className="flex items-center justify-between border-b border-b-[#E5E5E5] bg-[#F4F6F9] px-3 py-2 dark:border-b-[#222636] dark:bg-[#222636]">
        <span className="text-sm font-semibold text-foreground">Теги</span>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-foreground/80"
        >
          <Pencil className="size-3.5" />
          Изменить
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2  px-2 py-3">
        {(pwa.tags ?? []).length > 0 ? (
          (pwa.tags ?? []).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium text-foreground/80"
            >
              {tag}
            </span>
          ))
        ) : (
          <span className="text-xs text-muted-foreground">Нет тегов</span>
        )}
      </div>
    </section>
  );
}

function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-24 text-center">
      <div className="text-base font-semibold text-foreground">
        PWA не найдена
      </div>
      <p className="mt-2 max-w-[260px] text-sm text-muted-foreground">
        Возможно, она была удалена или перемещена в корзину.
      </p>
      <Link
        to="/pwa"
        className="mt-6 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
      >
        Вернуться к списку
      </Link>
    </div>
  );
}
