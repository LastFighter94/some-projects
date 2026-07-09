import * as React from "react";
import { ChevronDown, Upload } from "lucide-react";
import { DateRangePicker } from "@/components/date-range-picker";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ProtectedImg } from "@/components/ui/protected-img";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useReference } from "@/hooks/use-reference";
import { parseIsoDate, toIsoDate } from "@/lib/calendar-utils";
import { cn } from "@/lib/utils";
import type { TranslationEntry } from "@/api/pwas";
import { getTranslationValue } from "./translation-utils";
import { step4SelectTriggerClass } from "../field-styles";
import {
  PREVIEW_DEFAULT_APP_NAME,
  PREVIEW_DEFAULT_PUBLISHER,
  PREVIEW_DEFAULT_AGE_RATING,
  PREVIEW_DEFAULT_CATEGORY,
} from "@/components/pwa/create/phone-preview/preview-defaults";

type Props = {
  translations?: TranslationEntry[] | null;
  translationsLoading?: boolean;
};

const ICON_INPUT_ID = "main-section-icon-upload";

export function MainSection({ translations, translationsLoading }: Props) {
  const { step4, setStep4, setMeta } = usePwaCreateStore();
  const { data: ref } = useReference();

  const isTranslated = !!translations;
  const tv = (path: string, fallback: string) =>
    translationsLoading
      ? "Загрузка…"
      : (getTranslationValue(translations, path) ?? fallback);

  const parsedLastUpdatedDate =
    !isTranslated && step4.lastUpdatedDate
      ? parseIsoDate(step4.lastUpdatedDate)
      : null;

  function handleIconChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setStep4({ appIconUrl: url, appIconFile: file });
  }

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">Основное</h3>

      {/* Icon */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">Иконка</span>
        <label
          htmlFor={ICON_INPUT_ID}
          className="flex h-[100px] cursor-pointer items-center justify-center gap-3 rounded-lg border border-dashed border-input bg-secondary transition-colors hover:bg-secondary/80"
        >
          <input
            id={ICON_INPUT_ID}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleIconChange}
          />
          {step4.appIconUrl ? (
            <ProtectedImg
              src={step4.appIconUrl}
              alt="Иконка приложения"
              className="size-16 rounded-lg object-cover"
            />
          ) : (
            <>
              <Upload className="size-4 shrink-0 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Загрузите иконку приложения
              </span>
            </>
          )}
        </label>
      </div>

      {/* App name */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="main-section-app-name"
          className="text-sm font-medium text-foreground"
        >
          Название приложения
        </label>
        <Input
          id="main-section-app-name"
          placeholder={PREVIEW_DEFAULT_APP_NAME}
          value={tv("content.app_name", step4.appName)}
          readOnly={isTranslated}
          onChange={
            isTranslated
              ? undefined
              : (e) => {
                  const appName = e.target.value;
                  setStep4({ appName });
                  setMeta({ name: appName });
                }
          }
        />
      </div>

      {/* Publisher */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="main-section-publisher"
          className="text-sm font-medium text-foreground"
        >
          Издатель
        </label>
        <Input
          id="main-section-publisher"
          placeholder={PREVIEW_DEFAULT_PUBLISHER}
          value={tv("content.publisher", step4.publisher)}
          readOnly={isTranslated}
          onChange={
            isTranslated
              ? undefined
              : (e) => setStep4({ publisher: e.target.value })
          }
        />
      </div>

      <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      {/* Category / Age / Date row */}
      <div className="flex items-end gap-3">
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Категория</span>
          <Select
            value={tv("content.category", step4.category)}
            onValueChange={
              isTranslated ? undefined : (val) => setStep4({ category: val })
            }
            disabled={isTranslated}
          >
            <SelectTrigger
              variant="outlined"
              className={step4SelectTriggerClass}
            >
              <SelectValue placeholder={PREVIEW_DEFAULT_CATEGORY} />
            </SelectTrigger>
            <SelectContent>
              {(ref?.categories ?? []).map((opt) => (
                <SelectItem key={opt.code} value={opt.code}>
                  {opt.name}
                </SelectItem>
              ))}
              {(() => {
                const val = tv("content.category", step4.category);
                return val &&
                  !(ref?.categories ?? []).some((c) => c.code === val) ? (
                  <SelectItem value={val}>{val}</SelectItem>
                ) : null;
              })()}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Возраст</span>
          <Select
            value={tv("content.age_rating", step4.ageRating)}
            onValueChange={
              isTranslated ? undefined : (val) => setStep4({ ageRating: val })
            }
            disabled={isTranslated}
          >
            <SelectTrigger
              variant="outlined"
              className={step4SelectTriggerClass}
            >
              <SelectValue placeholder={PREVIEW_DEFAULT_AGE_RATING} />
            </SelectTrigger>
            <SelectContent>
              {(ref?.age_ratings ?? []).map((age) => (
                <SelectItem key={age} value={age}>
                  {age}
                </SelectItem>
              ))}
              {(() => {
                const val = tv("content.age_rating", step4.ageRating);
                return val && !(ref?.age_ratings ?? []).includes(val) ? (
                  <SelectItem value={val}>{val}</SelectItem>
                ) : null;
              })()}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <span
            id="main-section-last-updated-label"
            className="text-sm font-medium text-foreground"
          >
            Дата обновления
          </span>
          {isTranslated ? (
            <Input
              id="main-section-last-updated"
              aria-labelledby="main-section-last-updated-label"
              value={tv("content.last_updated_date", step4.lastUpdatedDate)}
              readOnly
            />
          ) : (
            <DateRangePicker
              singleOnly
              value={
                parsedLastUpdatedDate
                  ? { from: parsedLastUpdatedDate, to: null }
                  : null
              }
              onChange={(range) =>
                setStep4({
                  lastUpdatedDate: range.from ? toIsoDate(range.from) : "",
                })
              }
              resetBehavior="clear"
              placeholder="Выберите дату"
              className="w-full"
              renderTrigger={({ open, onToggle, label }) => (
                <button
                  type="button"
                  id="main-section-last-updated"
                  aria-labelledby="main-section-last-updated-label"
                  onClick={onToggle}
                  className={cn(
                    "flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm shadow-xs",
                    !parsedLastUpdatedDate && "text-muted-foreground",
                  )}
                  aria-label="Дата обновления"
                  aria-expanded={open}
                >
                  <span className="truncate">{label}</span>
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 opacity-50 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
              )}
            />
          )}
        </div>
      </div>
    </div>
  );
}
