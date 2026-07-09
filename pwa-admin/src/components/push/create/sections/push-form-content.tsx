import { useRef, useState } from "react";
import { Upload, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { usePushCreateStore } from "@/store/use-push-create-store";

function DropZone({
  label,
  previewUrl,
  onFile,
  onClear,
  className,
}: {
  label: string;
  previewUrl: string | null;
  onFile: (f: File) => void;
  onClear: () => void;
  className?: string;
}) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      <div
        role="button"
        tabIndex={0}
        className={cn(
          "relative flex h-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-[8px] border border-muted-foreground/30 bg-muted [border-style:dashed] transition-colors",
          !previewUrl && "hover:border-primary/60 hover:bg-muted/80",
          dragging && "border-primary bg-primary/5",
          previewUrl && "border-solid",
        )}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files[0];
          if (f) onFile(f);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
            e.target.value = "";
          }}
        />
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt={label}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="absolute top-1 right-1 flex size-7 items-center justify-center rounded-[8px] border border-[#E5E5E5] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.1)]"
            >
              <Trash2 className="size-3 text-[#DC2626]" />
            </button>
          </>
        ) : (
          <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
            <Upload className="size-4" />
            <span>{label}</span>
          </div>
        )}
      </div>
    </div>
  );
}

const FIELD_CLS = "h-9 w-full rounded-[8px] border-border";

export function PushFormContent() {
  const {
    notificationTitle,
    setNotificationTitle,
    notificationText,
    setNotificationText,
    clickUrl,
    setClickUrl,
    usePwaIcon,
    setUsePwaIcon,
    iconUrl,
    setIconUrl,
    setIconFile,
    iconPreviewUrl,
    setBannerFile,
    bannerPreviewUrl,
    hasSubmitted,
    getErrors,
  } = usePushCreateStore();

  const errors = hasSubmitted ? getErrors() : {};

  return (
    <div className="w-full rounded-xl border border-border shadow-sm">
      <div className="flex flex-col gap-5 px-4 pt-4 pb-5">
        <h3 className="text-xl font-semibold text-foreground">
          Контент уведомления
        </h3>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">
              Заголовок
            </label>
            <Input
              value={notificationTitle}
              onChange={(e) => setNotificationTitle(e.target.value)}
              placeholder="Акция выходного дня"
              className={cn(
                FIELD_CLS,
                errors.notificationTitle && "border-destructive",
              )}
            />
            {errors.notificationTitle && (
              <p className="text-xs text-destructive">
                {errors.notificationTitle}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">Текст</label>
            <Textarea
              value={notificationText}
              onChange={(e) => setNotificationText(e.target.value)}
              placeholder="Получите бонус 100% на первый депозит! Только сегодня."
              className={cn(
                "min-h-[80px] w-full resize rounded-[8px] border border-border bg-background px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring",
                errors.notificationText && "border-destructive",
              )}
            />
            {errors.notificationText && (
              <p className="text-xs text-destructive">
                {errors.notificationText}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">
              Ссылка перехода
            </label>
            <Input
              value={clickUrl}
              onChange={(e) => setClickUrl(e.target.value)}
              placeholder="https://www.offer-link.com/?geo=/bitcoin-to-"
              className={FIELD_CLS}
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center">
              <span className="text-sm font-medium text-foreground">
                Иконка
              </span>
              <div className="ml-auto flex items-center gap-3">
                <Checkbox
                  id="use-pwa-icon"
                  checked={usePwaIcon}
                  onCheckedChange={(v) => setUsePwaIcon(!!v)}
                  className="rounded-[6px] border-border bg-background shadow-xs"
                />
                <label
                  htmlFor="use-pwa-icon"
                  className="cursor-pointer text-sm font-medium text-foreground"
                >
                  Использовать иконку PWA
                </label>
              </div>
            </div>

            {!usePwaIcon && (
              <Input
                value={iconUrl}
                onChange={(e) => setIconUrl(e.target.value)}
                placeholder="https://cdn.example.com/icon.png"
                className={FIELD_CLS}
              />
            )}

            <div className={cn("flex flex-col gap-4", usePwaIcon && "hidden")}>
              <Separator className="border-border" />

              <div className="flex w-full gap-3">
                <DropZone
                  label="Иконка"
                  previewUrl={iconPreviewUrl}
                  onFile={setIconFile}
                  onClear={() => setIconFile(null)}
                  className="w-[100px] shrink-0"
                />
                <DropZone
                  label="Загрузите баннер для уведомления"
                  previewUrl={bannerPreviewUrl}
                  onFile={setBannerFile}
                  onClear={() => setBannerFile(null)}
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
