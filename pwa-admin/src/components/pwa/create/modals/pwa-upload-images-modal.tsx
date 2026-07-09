import * as React from "react";
import { Upload, Trash2 } from "lucide-react";
import { ProtectedImg } from "@/components/ui/protected-img";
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
  rectSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitleRow,
  ModalTitle,
  ModalDescription,
  ModalFooter,
  ModalClose,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { uploadFile } from "@/api/uploads";
import { toastError } from "@/lib/toast";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PwaUploadImagesModal({ open, onOpenChange }: Props) {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-[624px] bg-background">
        <UploadImagesForm onClose={() => onOpenChange(false)} />
      </ModalContent>
    </Modal>
  );
}

type LocalScreenshot = { id: string; url: string; file?: File };

function UploadImagesForm({ onClose }: { onClose: () => void }) {
  const { step4, setStep4 } = usePwaCreateStore();

  const [iconUrl, setIconUrl] = React.useState(step4.appIconUrl);
  const [iconFile, setIconFile] = React.useState<File | null>(
    step4.appIconFile,
  );
  const [iconDrag, setIconDrag] = React.useState(false);

  const [screenshots, setScreenshots] = React.useState<LocalScreenshot[]>(() =>
    step4.screenshots.map((s) => ({ id: s.url, url: s.url })),
  );
  const [shotDrag, setShotDrag] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const iconInputRef = React.useRef<HTMLInputElement>(null);
  const shotInputRef = React.useRef<HTMLInputElement>(null);

  const sensors = useSensors(useSensor(PointerSensor));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setScreenshots((prev) => {
        const oldIdx = prev.findIndex((s) => s.id === active.id);
        const newIdx = prev.findIndex((s) => s.id === over.id);
        return arrayMove(prev, oldIdx, newIdx);
      });
    }
  }

  function applyIcon(file: File) {
    if (iconUrl?.startsWith("blob:")) URL.revokeObjectURL(iconUrl);
    const url = URL.createObjectURL(file);
    setIconUrl(url);
    setIconFile(file);
  }

  function handleIconInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) applyIcon(file);
  }

  function handleIconDrop(e: React.DragEvent) {
    e.preventDefault();
    setIconDrag(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) applyIcon(file);
  }

  function handleShotsInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    addScreenshots(files);
    e.target.value = "";
  }

  function handleShotsDrop(e: React.DragEvent) {
    e.preventDefault();
    setShotDrag(false);
    const files = Array.from(e.dataTransfer.files).filter((f) =>
      f.type.startsWith("image/"),
    );
    addScreenshots(files);
  }

  function addScreenshots(files: File[]) {
    const added = files.map((file) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      file,
    }));
    setScreenshots((prev) => [...prev, ...added]);
  }

  function removeScreenshot(id: string) {
    setScreenshots((prev) => {
      const item = prev.find((s) => s.id === id);
      if (item?.url.startsWith("blob:")) URL.revokeObjectURL(item.url);
      return prev.filter((s) => s.id !== id);
    });
  }

  async function handleApply() {
    setLoading(true);
    try {
      let finalIconUrl = iconUrl;
      if (iconFile) {
        const { url } = await uploadFile(iconFile);
        finalIconUrl = url;
      }

      const uploadedScreenshots = await Promise.all(
        screenshots.map(async (s) => {
          if (s.file) {
            const { url } = await uploadFile(s.file);
            return { ...s, url };
          }
          return s;
        }),
      );

      setStep4({
        appIconUrl: finalIconUrl,
        appIconFile: null,
        screenshots: uploadedScreenshots.map((s, i) => ({
          url: s.url,
          platform: "all",
          sort_order: i,
        })),
      });
      onClose();
    } catch (e) {
      toastError(e, "Не удалось загрузить изображения");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ModalHeader>
        <ModalTitleRow>
          <ModalTitle>Загрузка изображений</ModalTitle>
        </ModalTitleRow>
        <ModalDescription>
          Выберите файл в формате JPG, PNG или WEBP для логотипа / галереи (до 2
          МБ). Формат AVIF разрешен только для галереи, размером до 1 МБ.
        </ModalDescription>
      </ModalHeader>

      <div className="flex flex-col gap-4">
        {/* Icon upload */}
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Иконка</span>
          <input
            ref={iconInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleIconInputChange}
          />
          <div
            role="button"
            tabIndex={0}
            onClick={() => iconInputRef.current?.click()}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") &&
              iconInputRef.current?.click()
            }
            onDragOver={(e) => {
              e.preventDefault();
              setIconDrag(true);
            }}
            onDragLeave={() => setIconDrag(false)}
            onDrop={handleIconDrop}
            className={`flex h-[150px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed transition-colors ${
              iconDrag
                ? "border-primary bg-primary/5"
                : "border-border bg-muted/40"
            }`}
          >
            {iconUrl ? (
              <ProtectedImg
                src={iconUrl}
                alt="Иконка"
                className="size-20 rounded-xl object-cover"
              />
            ) : (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Upload className="size-4" />
                <span className="text-sm font-medium">
                  Загрузите иконку приложения
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Screenshots upload */}
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">
            Превью приложения
          </span>
          <input
            ref={shotInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            className="hidden"
            onChange={handleShotsInputChange}
          />
          <div
            role="button"
            tabIndex={0}
            onClick={() => shotInputRef.current?.click()}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") &&
              shotInputRef.current?.click()
            }
            onDragOver={(e) => {
              e.preventDefault();
              setShotDrag(true);
            }}
            onDragLeave={() => setShotDrag(false)}
            onDrop={handleShotsDrop}
            className={`flex h-[149px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed transition-colors ${
              shotDrag
                ? "border-primary bg-primary/5"
                : "border-border bg-muted/40"
            }`}
          >
            <div className="flex items-center gap-3 text-muted-foreground">
              <Upload className="size-4" />
              <span className="text-sm font-medium">Загрузите превью</span>
            </div>
          </div>
        </div>

        {screenshots.length > 0 && (
          <>
            <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
            <p className="text-sm text-muted-foreground">
              Перетащите изображения чтобы изменить порядок
            </p>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={screenshots.map((s) => s.id)}
                strategy={rectSortingStrategy}
              >
                <div className="grid grid-cols-4 gap-2">
                  {screenshots.map((shot) => (
                    <SortableScreenshot
                      key={shot.id}
                      shot={shot}
                      onDelete={removeScreenshot}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </>
        )}
      </div>

      <ModalFooter>
        <ModalClose asChild>
          <Button variant="outline" disabled={loading}>
            Отмена
          </Button>
        </ModalClose>
        <Button onClick={handleApply} disabled={loading}>
          {loading ? "Загружаю..." : "Использовать"}
        </Button>
      </ModalFooter>
    </>
  );
}

type SortableScreenshotProps = {
  shot: LocalScreenshot;
  onDelete: (id: string) => void;
};

function SortableScreenshot({ shot, onDelete }: SortableScreenshotProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: shot.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      className="relative aspect-[9/16] overflow-hidden rounded-lg"
    >
      <ProtectedImg
        src={shot.url}
        alt=""
        className="h-full w-full object-cover"
        {...listeners}
        {...attributes}
      />
      <button
        type="button"
        onClick={() => onDelete(shot.id)}
        className="absolute right-1 top-1 flex size-7 items-center justify-center rounded-lg border border-border bg-white shadow-xs transition-opacity hover:opacity-80"
      >
        <Trash2 className="size-3 text-destructive" />
      </button>
    </div>
  );
}
