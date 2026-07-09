import * as React from "react";
import {
  ChevronDown,
  ChevronUp,
  GripVertical,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { aiGenerateAvatar } from "@/api/pwas";
import { toastError } from "@/lib/toast";
import type { ReviewDraft } from "@/store/use-pwa-create-store";
import {
  DEFAULT_ANDROID_REVIEWS,
  PREVIEW_DEFAULT_DEMO_REVIEW,
} from "@/components/pwa/create/phone-preview/preview-defaults";

const DEMO_REVIEW = PREVIEW_DEFAULT_DEMO_REVIEW;
const DEMO_ANDROID_REVIEW = DEFAULT_ANDROID_REVIEWS[0];

type Props = {
  review: ReviewDraft;
  onUpdate: (patch: Partial<ReviewDraft>) => void;
  onRemove: () => void;
  autoDate: boolean;
  defaultExpanded?: boolean;
};

function formatDateShort(date: string | undefined | null): string {
  if (!date) return "—";
  const parts = date.split(".");
  if (parts.length === 3)
    return `${parts[0]}.${parts[1]}.${parts[2].slice(-2)}`;
  return date;
}

export function ReviewCard({
  review,
  onUpdate,
  onRemove,
  autoDate,
  defaultExpanded = false,
}: Props) {
  const { draftId } = usePwaCreateStore();
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = React.useState("");
  const [avatarLoading, setAvatarLoading] = React.useState(false);

  const avatarInputId = `review-avatar-${review.sort_order}`;

  React.useEffect(() => {
    const url = avatarPreviewUrl;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [avatarPreviewUrl]);

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatarPreviewUrl(url);
  }

  async function handleGenerateAvatar() {
    if (!draftId) return;
    setAvatarLoading(true);
    try {
      const { avatar_url } = await aiGenerateAvatar(draftId, {
        seed: review.author_name || undefined,
      });
      onUpdate({ avatar_url });
      setAvatarPreviewUrl(avatar_url);
    } catch (e) {
      toastError(e, "Не удалось сгенерировать аватар");
    } finally {
      setAvatarLoading(false);
    }
  }

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: review.sort_order });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "flex w-[600px] flex-col rounded-lg border border-input bg-background shadow-sm",
        isDragging && "z-10 opacity-50 shadow-md",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex min-w-0 flex-1 items-center gap-5">
          <button
            type="button"
            aria-label="Переместить"
            className="shrink-0 cursor-grab text-foreground active:cursor-grabbing"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="size-3.5" />
          </button>

          <span className="truncate text-xl font-semibold text-foreground">
            {review.author_name || "Новый отзыв"}
          </span>

          <div className="flex shrink-0 items-center gap-0.5">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className="size-3 text-primary"
                fill={i < review.rating ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={1.5}
              />
            ))}
          </div>

          <span className="shrink-0 text-sm font-medium text-foreground">
            {formatDateShort(review.review_date)}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            aria-label="Удалить отзыв"
            onClick={onRemove}
            className="flex size-8 items-center justify-center rounded-sm border border-input bg-background shadow-xs hover:bg-muted"
          >
            <Trash2 className="size-3 text-destructive" />
          </button>
          <button
            type="button"
            aria-label={expanded ? "Свернуть" : "Развернуть"}
            onClick={() => setExpanded((v) => !v)}
            className="flex size-8 items-center justify-center rounded-lg bg-background hover:bg-muted"
          >
            {expanded ? (
              <ChevronUp className="size-4" />
            ) : (
              <ChevronDown className="size-4" />
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="flex flex-col gap-5 px-4 pb-6">
          <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

          {/* Автор | Дата | Лайки */}
          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Автор</span>
              <Input
                value={review.author_name}
                onChange={(e) => onUpdate({ author_name: e.target.value })}
                placeholder={DEMO_REVIEW.author_name}
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Дата</span>
              <Input
                value={review.review_date}
                onChange={(e) => onUpdate({ review_date: e.target.value })}
                placeholder={DEMO_REVIEW.review_date}
                disabled={autoDate}
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Лайки</span>
              <Input
                type="number"
                min={0}
                value={review.likes_count}
                onChange={(e) =>
                  onUpdate({ likes_count: Number(e.target.value) })
                }
                placeholder={String(DEMO_REVIEW.likes_count)}
              />
            </div>
          </div>

          {/* Оценка */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">Оценка</span>
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Поставить оценку ${i + 1}`}
                  onClick={() => onUpdate({ rating: i + 1 })}
                >
                  <Star
                    className="size-7 text-primary"
                    fill={i < review.rating ? "#4D70FA" : "none"}
                    stroke="#4D70FA"
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Заголовок iOS | Helpful count Android */}
          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-sm font-medium text-foreground">
                Заголовок iOS
              </span>
              <Input
                value={review.title}
                onChange={(e) => onUpdate({ title: e.target.value })}
                placeholder={DEMO_REVIEW.title}
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-sm font-medium text-foreground">
                Helpful count Android
              </span>
              <Input
                type="number"
                min={0}
                value={review.helpful_count}
                onChange={(e) =>
                  onUpdate({ helpful_count: Number(e.target.value) })
                }
                placeholder={String(DEMO_ANDROID_REVIEW.helpful_count)}
              />
            </div>
          </div>

          {/* Текст отзыва */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">
              Текст отзыва
            </span>
            <Textarea
              variant="outlined"
              value={review.text}
              onChange={(e) => onUpdate({ text: e.target.value })}
              placeholder={DEMO_REVIEW.text}
              className="min-h-[80px]"
            />
          </div>

          {/* Аватар */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium text-foreground">Аватар</span>

            <label
              htmlFor={avatarInputId}
              className="flex h-[100px] cursor-pointer items-center justify-center rounded-sm border border-dashed border-input bg-[#F4F6F9] dark:bg-muted"
            >
              <input
                id={avatarInputId}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleAvatarChange}
              />
              {avatarPreviewUrl ? (
                <img
                  src={avatarPreviewUrl}
                  alt=""
                  className="size-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex items-center gap-3">
                  <Upload className="size-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Загрузите аватар для отзыва
                  </span>
                </div>
              )}
            </label>

            <button
              type="button"
              onClick={handleGenerateAvatar}
              disabled={avatarLoading || !draftId}
              className="flex h-9 w-full items-center justify-center gap-2 rounded-[10px] bg-primary text-sm font-medium text-primary-foreground shadow-xs disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Sparkles className="size-3" />
              {avatarLoading
                ? "Генерирую..."
                : "Сгенерировать случайный аватар AI"}
            </button>
          </div>

          <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

          {/* Ответ разработчика */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">↳</span>
              <span className="text-sm font-medium text-foreground">
                Ответ разработчика
              </span>
            </div>

            {/* Автор ответа | Дата ответа */}
            <div className="flex gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <span className="text-sm font-medium text-foreground">
                  Автор ответа
                </span>
                <Input
                  value={review.reply_author}
                  onChange={(e) => onUpdate({ reply_author: e.target.value })}
                  placeholder="Разработчик"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <span className="text-sm font-medium text-foreground">
                  Дата ответа
                </span>
                <Input
                  value={review.reply_date}
                  onChange={(e) => onUpdate({ reply_date: e.target.value })}
                  placeholder="12.04.2026"
                  disabled={autoDate}
                />
              </div>
            </div>

            {/* Текст ответа */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-foreground">
                Текст ответа
              </span>
              <Textarea
                variant="outlined"
                value={review.reply_text}
                onChange={(e) => onUpdate({ reply_text: e.target.value })}
                placeholder="Спасибо за отзыв! Мы рады что приложение вам нравится."
                className="min-h-[80px]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
