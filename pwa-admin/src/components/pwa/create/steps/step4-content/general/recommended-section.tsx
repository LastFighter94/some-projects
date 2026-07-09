import * as React from "react";
import { GripVertical, Plus, Trash2, Upload } from "lucide-react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { usePwas } from "@/hooks/use-pwas";
import { uploadFile } from "@/api/uploads";
import { toastError } from "@/lib/toast";
import type { RecommendedInput } from "@/api/pwas";
import { PREVIEW_DEFAULT_CATEGORY } from "@/components/pwa/create/phone-preview/preview-defaults";

const ICON_INPUT_ID = "recommended-section-icon-upload";

type Draft = {
  iconUrl: string;
  iconFile: File | null;
  name: string;
  category: string;
  link: string;
};

const EMPTY_DRAFT: Draft = {
  iconUrl: "",
  iconFile: null,
  name: "",
  category: "",
  link: "",
};

export function RecommendedSection() {
  const { step4, setStep4 } = usePwaCreateStore();
  const { pwas, loading: pwasLoading, fetch: fetchPwas } = usePwas();
  const [draft, setDraft] = React.useState<Draft>({ ...EMPTY_DRAFT });
  const [adding, setAdding] = React.useState(false);

  React.useEffect(() => {
    const controller = new AbortController();
    fetchPwas(controller.signal);
    return () => controller.abort();
  }, [fetchPwas]);

  // Revoke object URL when icon changes or component unmounts
  React.useEffect(() => {
    const url = draft.iconUrl;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [draft.iconUrl]);

  function handleIconChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setDraft((d) => ({ ...d, iconUrl: url, iconFile: file }));
  }

  function handleAddFromPwa(pwa: { name: string; domain_name: string | null }) {
    if (step4.recommended.some((r) => r.name === pwa.name)) return;
    appendRecommended({
      icon_url: "",
      name: pwa.name,
      category: "",
      link: pwa.domain_name ?? "",
    });
  }

  async function handleAddNew() {
    if (!draft.name.trim() && !draft.link.trim()) return;
    const iconBlobUrl = draft.iconUrl.startsWith("blob:")
      ? draft.iconUrl
      : null;
    const iconFile = draft.iconFile;
    setAdding(true);
    try {
      let iconUrl = "";
      if (iconFile) {
        const { url } = await uploadFile(iconFile);
        iconUrl = url;
      }
      appendRecommended({
        icon_url: iconUrl,
        name: draft.name,
        category: draft.category,
        link: draft.link,
      });
      if (iconBlobUrl) {
        URL.revokeObjectURL(iconBlobUrl);
      }
      setDraft({ ...EMPTY_DRAFT });
    } catch (e) {
      if (iconBlobUrl) {
        URL.revokeObjectURL(iconBlobUrl);
      }
      setDraft((d) => ({
        ...d,
        iconUrl: iconFile ? URL.createObjectURL(iconFile) : "",
        iconFile,
      }));
      toastError(e, "Не удалось загрузить иконку");
    } finally {
      setAdding(false);
    }
  }

  function appendRecommended(entry: Omit<RecommendedInput, "sort_order">) {
    const nextSortOrder =
      step4.recommended.length === 0
        ? 0
        : Math.max(...step4.recommended.map((r) => r.sort_order)) + 1;
    setStep4({
      recommended: [
        ...step4.recommended,
        { ...entry, sort_order: nextSortOrder },
      ],
    });
  }

  function handleRemove(index: number) {
    // Do NOT remap sort_orders — stable IDs must not change
    setStep4({ recommended: step4.recommended.filter((_, i) => i !== index) });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = step4.recommended.findIndex(
      (r) => r.sort_order === active.id,
    );
    const newIdx = step4.recommended.findIndex((r) => r.sort_order === over.id);
    if (oldIdx === -1 || newIdx === -1) return;
    // arrayMove reorders the array — IDs stay the same, only positions change
    setStep4({ recommended: arrayMove(step4.recommended, oldIdx, newIdx) });
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const alreadyAddedNames = new Set(step4.recommended.map((r) => r.name));

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-foreground">
            Рекомендуемые приложения
          </h3>
          <span className="rounded-lg border border-input px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
            Опционально
          </span>
        </div>
        <p className="text-base text-muted-foreground">
          Отображается как Top 5 в App Store и Other interesting apps в Google
          Play
        </p>
      </div>

      {/* Existing PWAs quick-add */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">
          Добавьте ваши PWA
        </span>
        <div className="flex flex-col gap-3">
          {pwasLoading && (
            <p className="text-sm text-muted-foreground">Загрузка...</p>
          )}
          {!pwasLoading && pwas.length === 0 && (
            <p className="text-sm text-muted-foreground">Нет доступных PWA</p>
          )}
          {pwas.map((pwa) => {
            const added = alreadyAddedNames.has(pwa.name);
            return (
              <div key={pwa.id} className="flex items-center gap-2">
                <Input
                  readOnly
                  value={pwa.name}
                  className="flex-1 cursor-default"
                />
                <button
                  type="button"
                  aria-label={`Добавить ${pwa.name}`}
                  disabled={added}
                  onClick={() => handleAddFromPwa(pwa)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-input bg-background shadow-xs hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="size-3" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      {/* New PWA form */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-medium text-foreground">
          Добавьте новую PWA
        </span>

        <div className="flex gap-3">
          {/* Icon upload */}
          <label
            htmlFor={ICON_INPUT_ID}
            className="flex h-[84px] w-[84px] shrink-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input bg-secondary transition-colors hover:bg-secondary/80"
          >
            <input
              id={ICON_INPUT_ID}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleIconChange}
            />
            {draft.iconUrl ? (
              <img
                src={draft.iconUrl}
                alt=""
                className="size-full rounded-lg object-cover"
              />
            ) : (
              <>
                <Upload className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                  Иконка
                </span>
              </>
            )}
          </label>

          {/* Name + Category + Link */}
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex gap-3">
              <Input
                placeholder="Название"
                value={draft.name}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, name: e.target.value }))
                }
                className="flex-1"
              />
              <Input
                placeholder={PREVIEW_DEFAULT_CATEGORY}
                value={draft.category}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, category: e.target.value }))
                }
                className="flex-1"
              />
            </div>
            <Input
              placeholder="Ссылка"
              value={draft.link}
              onChange={(e) =>
                setDraft((d) => ({ ...d, link: e.target.value }))
              }
            />
          </div>

          {/* Clear draft */}
          <button
            type="button"
            aria-label="Очистить форму"
            onClick={() => setDraft({ ...EMPTY_DRAFT })}
            className="flex h-[84px] w-8 shrink-0 items-center rounded-sm justify-center rounded-lg border border-input bg-background shadow-xs hover:bg-muted"
          >
            <Trash2 className="size-3 text-destructive" />
          </button>
        </div>

        <button
          type="button"
          disabled={adding}
          onClick={handleAddNew}
          className={cn(
            "flex h-9 w-full items-center justify-center rounded-[10px] bg-primary text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90 disabled:cursor-wait disabled:opacity-70",
          )}
        >
          {adding ? "Загрузка..." : "+ Добавить приложение"}
        </button>
      </div>

      {/* Added list */}
      {step4.recommended.length > 0 && (
        <>
          <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">
              Добавленные PWA
            </span>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={step4.recommended.map((r) => r.sort_order)}
                strategy={verticalListSortingStrategy}
              >
                <div className="flex flex-col gap-3">
                  {step4.recommended.map((rec, i) => (
                    <SortableRecommendedItem
                      key={rec.sort_order}
                      rec={rec}
                      onRemove={() => handleRemove(i)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        </>
      )}
    </div>
  );
}

type SortableItemProps = {
  rec: RecommendedInput;
  onRemove: () => void;
};

function SortableRecommendedItem({ rec, onRemove }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: rec.sort_order });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={cn(
        "flex h-9 items-center gap-3 rounded-lg border border-input px-3 shadow-xs bg-background",
        isDragging && "z-10 opacity-50 shadow-md",
      )}
    >
      <button
        type="button"
        aria-label="Переместить"
        className="cursor-grab active:cursor-grabbing shrink-0 text-foreground"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="size-3.5" />
      </button>
      <span className="flex-1 truncate text-base text-foreground">
        {rec.link || rec.name}
      </span>
      <button
        type="button"
        aria-label={`Удалить ${rec.name}`}
        onClick={onRemove}
        className="shrink-0 text-destructive hover:text-destructive/80"
      >
        <Trash2 className="size-3" />
      </button>
    </div>
  );
}
