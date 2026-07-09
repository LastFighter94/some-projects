import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  Info,
  Plus,
  Upload,
} from "lucide-react";
import { PwaUploadImagesModal } from "@/components/pwa/create/modals/pwa-upload-images-modal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useMediaTemplates } from "@/hooks/use-media-templates";
import { applyTemplate } from "@/api/pwas";
import { toastError } from "@/lib/toast";
import type { MediaTemplate } from "@/api/media-templates";
import type { InstallButtonLoader } from "@/api/pwas";
import {
  INSTALL_BUTTON_LOADER_OPTIONS,
  normalizeInstallButtonLoader,
} from "@/lib/pwa/install-button-loader";
import { step4SelectTriggerClass } from "../field-styles";

const PER_PAGE = 2;

export function MediaTemplateSection() {
  const { step3, setStep3, draftId, setStep4 } = usePwaCreateStore();
  const buttonLoader = normalizeInstallButtonLoader(step3.buttonLoader);
  const { templates, loading, fetch } = useMediaTemplates();
  const [page, setPage] = React.useState(1);
  const [uploadOpen, setUploadOpen] = React.useState(false);
  const [templateLoading, setTemplateLoading] = React.useState(false);

  async function handleSelectTemplate(id: number) {
    setStep3({ mediaTemplateId: id });
    if (!draftId) return;
    setTemplateLoading(true);
    try {
      const result = await applyTemplate(draftId, {
        media_template_id: id,
        mode: "overwrite",
      });
      setStep4({
        appIconUrl: result.content?.app_icon_url ?? "",
        appIconFile: null,
        screenshots: result.screenshots.map((s, i) => ({
          url: s.url,
          platform: s.platform,
          sort_order: i,
        })),
      });
    } catch (e) {
      toastError(e, "Не удалось применить шаблон");
    } finally {
      setTemplateLoading(false);
    }
  }

  React.useEffect(() => {
    const controller = new AbortController();
    fetch(controller.signal);
    return () => controller.abort();
  }, [fetch]);

  const totalPages = Math.max(1, Math.ceil(templates.length / PER_PAGE));
  const visible = templates.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">
        Медиа - шаблон по вертикали
      </h3>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">
          Загрузчик на кнопке
        </span>
        <Select
          value={buttonLoader}
          onValueChange={(val) =>
            setStep3({
              buttonLoader: normalizeInstallButtonLoader(
                val as InstallButtonLoader,
              ),
            })
          }
        >
          <SelectTrigger variant="outlined" className={step4SelectTriggerClass}>
            <SelectValue placeholder="Не использовать" />
          </SelectTrigger>
          <SelectContent>
            {INSTALL_BUTTON_LOADER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      <h3 className="text-xl font-semibold text-foreground">
        Иконка и галерея приложения
      </h3>

      <div className="flex items-start gap-3 rounded-lg border border-input bg-secondary p-3 shadow-xs">
        <Info className="mt-0.5 size-3 shrink-0 text-primary" />
        <span className="text-sm text-primary">
          Иконка: JPG, PNG, WEBP — до 2 МБ,
          квадратная&nbsp;&nbsp;·&nbsp;&nbsp;Галерея: JPG, PNG, WEBP до 2 МБ,
          AVIF до 1 МБ · пропорции 9:16
        </span>
      </div>

      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-foreground">
          Выберите набор картинок для PWA
          <br />
          или загрузите свои
        </span>
        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="inline-flex h-8 shrink-0 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground shadow-xs"
        >
          Загрузить свои
          <Upload className="size-3" />
        </button>
      </div>

      <PwaUploadImagesModal open={uploadOpen} onOpenChange={setUploadOpen} />

      <div className="flex flex-col gap-3">
        {loading && (
          <p className="text-sm text-muted-foreground">Загрузка шаблонов...</p>
        )}
        {!loading && templates.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-input bg-secondary py-8 text-center">
            <Images className="size-8 text-muted-foreground/50" />
            <p className="text-sm font-medium text-foreground">
              Шаблоны пока недоступны
            </p>
            <p className="text-sm text-muted-foreground">
              Загрузите свои картинки или попробуйте позже
            </p>
          </div>
        )}
        {visible.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={step3.mediaTemplateId === template.id}
            disabled={templateLoading}
            onSelect={() => handleSelectTemplate(template.id)}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <TemplatePagination page={page} total={totalPages} onChange={setPage} />
      )}
    </div>
  );
}

type TemplateCardProps = {
  template: MediaTemplate;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
};

function TemplateCard({
  template,
  selected,
  disabled,
  onSelect,
}: TemplateCardProps) {
  const sorted = [...template.screenshots].sort(
    (a, b) => a.sort_order - b.sort_order,
  );

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={disabled ? undefined : onSelect}
      onKeyDown={(e) =>
        !disabled && (e.key === "Enter" || e.key === " ") && onSelect()
      }
      className={cn(
        "flex flex-row items-start gap-2 rounded-lg p-3 transition-colors",
        selected
          ? "border border-primary bg-muted"
          : "cursor-pointer border border-transparent hover:bg-muted/50",
      )}
    >
      {sorted.map((shot, i) => (
        <img
          key={shot.sort_order}
          src={shot.url}
          alt=""
          className={cn(
            "shrink-0 rounded-lg object-cover",
            i === 0 ? "h-32 w-32" : "h-[246px] w-[130px]",
          )}
        />
      ))}
      {selected && (
        <div className="flex h-[246px] w-[130px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-primary">
          <Plus className="size-3 text-primary" />
          <span className="text-sm font-medium text-primary">Добавить</span>
        </div>
      )}
    </div>
  );
}

type PaginationProps = {
  page: number;
  total: number;
  onChange: (page: number) => void;
};

function TemplatePagination({ page, total, onChange }: PaginationProps) {
  const pages = buildPages(page, total);

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Предыдущая страница"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className="flex h-9 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted disabled:opacity-40"
      >
        <ChevronLeft className="size-4" />
      </button>

      {pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`ellipsis-${i}`}
            className="flex h-9 w-9 items-center justify-center text-sm text-muted-foreground"
          >
            ...
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p as number)}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
              page === p
                ? "border border-border bg-background shadow-xs"
                : "hover:bg-muted",
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        aria-label="Следующая страница"
        disabled={page === total}
        onClick={() => onChange(page + 1)}
        className="flex h-9 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted disabled:opacity-40"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}

const WINDOW = 1; // страниц вокруг текущей с каждой стороны

function buildPages(current: number, total: number): (number | "…")[] {
  const maxWithout = 2 * WINDOW + 3; // first + last + window*2 + current
  if (total <= maxWithout)
    return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "…")[] = [1];
  if (current > WINDOW + 2) pages.push("…");
  for (
    let p = Math.max(2, current - WINDOW);
    p <= Math.min(total - 1, current + WINDOW);
    p++
  ) {
    pages.push(p);
  }
  if (current < total - WINDOW - 1) pages.push("…");
  pages.push(total);
  return pages;
}
