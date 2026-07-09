import * as React from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocales } from "@/hooks/use-locales";

type Props = {
  locales: string[];
  activeLocale: string;
  onSelect: (locale: string) => void;
  onRemove: (locale: string) => void;
  onAddClick: () => void;
};

export function TranslationLocalesBar({
  locales,
  activeLocale,
  onSelect,
  onRemove,
  onAddClick,
}: Props) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const { locales: allLocales } = useLocales();

  function scroll(direction: "left" | "right") {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -160 : 160,
      behavior: "smooth",
    });
  }

  return (
    <div className="w-[820px] flex flex-col gap-2">
      <span className="text-sm font-medium text-foreground">
        Языки перевода
      </span>
      <div className="flex items-center gap-2">
        {/* scrollable strip */}
        <div className="flex h-9 flex-1 items-center overflow-hidden rounded-lg border border-border light:bg-white shadow-xs">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="flex h-full w-9 shrink-0 items-center justify-center border-r border-border text-muted-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div
            ref={scrollRef}
            className="flex h-full flex-1 items-stretch overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {locales.map((locale) => (
              <div
                key={locale}
                className={cn(
                  "flex h-full shrink-0 items-center gap-2 border-r border-border px-4 text-sm font-medium text-foreground transition-colors",
                  activeLocale === locale
                    ? "bg-muted text-primary-background"
                    : "",
                )}
              >
                <button
                  type="button"
                  onClick={() => onSelect(locale)}
                  className="flex items-center"
                >
                  {allLocales.find((l) => l.code === locale)?.name ?? locale}
                </button>
                <button
                  type="button"
                  disabled={locales.length === 1}
                  onClick={() => onRemove(locale)}
                  className="text-destructive opacity-80 transition-opacity hover:opacity-100 disabled:pointer-events-none disabled:opacity-30"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scroll("right")}
            className="flex h-full w-9 shrink-0 items-center justify-center text-muted-foreground border-l border-border transition-colors hover:text-foreground"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        {/* add locale — opens AI translate modal */}
        <button
          type="button"
          onClick={onAddClick}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card shadow-xs transition-colors hover:bg-muted"
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );
}
