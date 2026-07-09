import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { RadioGroup } from "radix-ui";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { cn } from "@/lib/utils";
import type { TrackerWhiteSource } from "@/api/pwas";
import {
  isValidUrl,
  REQUIRED_ERROR_MESSAGE,
  URL_ERROR_MESSAGE,
} from "./validation";

const SOURCE_OPTIONS: {
  value: TrackerWhiteSource;
  title: string;
  description: string;
}[] = [
  {
    value: "none",
    title: "Не использовать",
    description: "Весь трафик без клоаки",
  },
  {
    value: "redirect301",
    title: "Редирект 301",
    description: "Перенаправить на адрес",
  },
  {
    value: "custom",
    title: "Загрузить свой",
    description: "Загрузить свой white-page файл",
  },
];

function whitePageFileLabel(step2: {
  whitePageFile: File | null;
  whitePageAssetUrl: string | null;
}): string {
  if (step2.whitePageFile) return step2.whitePageFile.name;
  if (step2.whitePageAssetUrl) {
    try {
      const name = decodeURIComponent(
        step2.whitePageAssetUrl.split("/").pop() ?? "",
      );
      return name ? `${name} (загружен)` : "Файл загружен";
    } catch {
      return "Файл загружен";
    }
  }
  return "Загрузить white-page файл";
}

export function SectionWhiteSource() {
  const { step2, setStep2 } = usePwaCreateStore();
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const redirectUrlError =
    step2.whiteSource === "redirect301"
      ? !step2.whiteRedirectUrl.trim()
        ? REQUIRED_ERROR_MESSAGE
        : !isValidUrl(step2.whiteRedirectUrl)
          ? URL_ERROR_MESSAGE
          : null
      : null;

  const filePickError =
    step2.whiteSource === "custom" &&
    !step2.whitePageFile &&
    !step2.whitePageAssetUrl
      ? REQUIRED_ERROR_MESSAGE
      : null;

  const fileLabel = whitePageFileLabel(step2);
  const hasWhitePage = Boolean(step2.whitePageFile || step2.whitePageAssetUrl);

  return (
    <div className="flex w-[600px] flex-col gap-5 rounded-xl border border-input bg-background pt-5 px-4 pb-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">Источник вайта</h3>

      <RadioGroup.Root
        value={step2.whiteSource}
        onValueChange={(val) =>
          setStep2({ whiteSource: val as TrackerWhiteSource })
        }
        className="flex flex-col gap-3"
      >
        {SOURCE_OPTIONS.map((option) => {
          const isSelected = step2.whiteSource === option.value;
          return (
            <RadioGroup.Item
              key={option.value}
              value={option.value}
              className={cn(
                "flex items-center gap-3 rounded-[8px] border p-3 text-left shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-colors",
                isSelected
                  ? "border border-primary bg-muted"
                  : "border-input bg-background",
              )}
            >
              <span
                className={cn(
                  "relative mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border bg-background shadow-[0_1px_2px_rgba(0,0,0,0.1)]",
                  isSelected ? "border-input" : "border-input",
                )}
              >
                <RadioGroup.Indicator>
                  <span className="block size-2 rounded-full bg-primary" />
                </RadioGroup.Indicator>
              </span>
              <span className="flex flex-col items-start">
                <span className="text-base text-foreground">
                  {option.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {option.description}
                </span>
              </span>
            </RadioGroup.Item>
          );
        })}
      </RadioGroup.Root>

      {step2.whiteSource === "redirect301" && (
        <>
          <Separator orientation="horizontal" />

          <div className="flex flex-col gap-1.5">
            <h3 className="text-xl font-semibold text-foreground">
              URL для редиректа по ГЕО
            </h3>
            <Input
              placeholder="https://www.offer-link.com/?geo=/bit"
              value={step2.whiteRedirectUrl}
              onChange={(e) => setStep2({ whiteRedirectUrl: e.target.value })}
              aria-invalid={!!redirectUrlError}
            />
            {redirectUrlError && (
              <span className="text-xs text-destructive">
                {redirectUrlError}
              </span>
            )}
          </div>
        </>
      )}

      {step2.whiteSource === "custom" && (
        <>
          <Separator orientation="horizontal" />

          <div className="flex flex-col gap-1.5">
            <h3 className="text-xl font-semibold text-foreground">
              White-page файл
            </h3>
            <div
              role="button"
              tabIndex={0}
              className={cn(
                "flex h-[100px] cursor-pointer items-center justify-center rounded-[8px] border border-muted-foreground/30 bg-muted [border-style:dashed] transition-colors hover:border-primary/60 hover:bg-muted/80",
                dragging && "border-primary bg-primary/5",
              )}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) =>
                e.key === "Enter" && fileInputRef.current?.click()
              }
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                const f = e.dataTransfer.files[0];
                if (f) setStep2({ whitePageFile: f });
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".zip,.html"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setStep2({ whitePageFile: f });
                }}
              />
              <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
                <Upload className="size-4" />
                <span
                  className={cn(
                    "max-w-[300px] truncate",
                    hasWhitePage && "text-foreground",
                  )}
                >
                  {fileLabel}
                </span>
              </div>
            </div>
            {filePickError && (
              <span className="text-xs text-destructive">{filePickError}</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
