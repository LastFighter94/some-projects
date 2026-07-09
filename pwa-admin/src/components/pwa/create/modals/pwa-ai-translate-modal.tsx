import * as React from "react";
import { X, ChevronDown, ChevronUp, Search, Check } from "lucide-react";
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
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { useLocales } from "@/hooks/use-locales";
import { aiTranslate, putTranslations } from "@/api/pwas";
import { toastError } from "@/lib/toast";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentLocales: string[];
  onSuccess: (added: string[]) => void;
};

export function PwaAiTranslateModal(props: Props) {
  return (
    <Modal open={props.open} onOpenChange={props.onOpenChange}>
      <ModalContent className="max-w-[616px] bg-background">
        <AiTranslateForm
          currentLocales={props.currentLocales}
          onSuccess={props.onSuccess}
          onClose={() => props.onOpenChange(false)}
        />
      </ModalContent>
    </Modal>
  );
}

type FormProps = {
  currentLocales: string[];
  onSuccess: (added: string[]) => void;
  onClose: () => void;
};

function AiTranslateForm({ currentLocales, onSuccess, onClose }: FormProps) {
  const { draftId } = usePwaCreateStore();
  const { locales: allLocales } = useLocales();

  const [fromLocale, setFromLocale] = React.useState(currentLocales[0] ?? "ru");
  const [fromOpen, setFromOpen] = React.useState(false);

  const [toLocales, setToLocales] = React.useState<string[]>([]);
  const [toSearch, setToSearch] = React.useState("");
  const [toOpen, setToOpen] = React.useState(false);

  const [loading, setLoading] = React.useState(false);

  const fromRef = React.useRef<HTMLDivElement>(null);
  const toRef = React.useRef<HTMLDivElement>(null);

  useClickOutside(fromRef, () => setFromOpen(false));
  useClickOutside(toRef, () => setToOpen(false));

  const available = allLocales.filter((l) => !currentLocales.includes(l.code));
  const filtered = available.filter((l) =>
    l.name.toLowerCase().includes(toSearch.toLowerCase()),
  );

  function toggleToLocale(code: string) {
    setToLocales((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  }

  async function handleTranslate() {
    if (!draftId || toLocales.length === 0) return;
    setLoading(true);
    try {
      for (const targetLocale of toLocales) {
        const response = await aiTranslate(draftId, {
          source_locale: fromLocale,
          target_locale: targetLocale,
        });
        await putTranslations(draftId, response.locale, response.translations);
      }
      onSuccess(toLocales);
      onClose();
    } catch (e) {
      toastError(e, "Не удалось выполнить перевод");
    } finally {
      setLoading(false);
    }
  }

  const fromName =
    allLocales.find((l) => l.code === fromLocale)?.name ?? fromLocale;

  return (
    <>
      <ModalHeader>
        <ModalTitleRow>
          <ModalTitle>Добавление перевода с AI</ModalTitle>
        </ModalTitleRow>
        <ModalDescription>
          Перевод распространяется на контент страниц и отзывы.
        </ModalDescription>
      </ModalHeader>

      <div className="flex flex-col gap-5">
        {/* Source locale — single select from already-added locales */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-foreground">
            Язык который переводим
          </label>
          <div ref={fromRef} className="relative">
            <button
              type="button"
              className="flex w-full h-10 items-center gap-2 rounded-lg border border-border bg-background px-3 text-left"
              onClick={() => setFromOpen((o) => !o)}
            >
              <span className="flex-1 text-sm">
                {fromLocale.toUpperCase()}/{fromName}
              </span>
              {fromOpen ? (
                <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
              ) : (
                <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
              )}
            </button>

            {fromOpen && (
              <div className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-popover shadow-md">
                <div className="py-1">
                  {currentLocales.map((code) => {
                    const name =
                      allLocales.find((l) => l.code === code)?.name ?? code;
                    return (
                      <button
                        key={code}
                        type="button"
                        className="flex w-full items-center justify-between px-3 py-2.5 text-sm hover:bg-muted"
                        onClick={() => {
                          setFromLocale(code);
                          setFromOpen(false);
                        }}
                      >
                        {code.toUpperCase()}/{name}
                        {fromLocale === code && (
                          <Check className="size-4 text-primary" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Target locales — multi-select from available locales */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-foreground">
            Язык <span className="text-primary underline">на</span> который
            переводим
          </label>
          <div ref={toRef} className="relative">
            <button
              type="button"
              className="flex w-full min-h-10 items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-left"
              onClick={() => setToOpen((o) => !o)}
            >
              <div className="flex flex-1 flex-wrap gap-1.5">
                {toLocales.length === 0 ? (
                  <span className="text-sm text-muted-foreground">
                    Выберите языки...
                  </span>
                ) : (
                  toLocales.map((code) => {
                    const name =
                      allLocales.find((l) => l.code === code)?.name ?? code;
                    return (
                      <span
                        key={code}
                        className="inline-flex items-center gap-1 rounded-sm bg-primary px-2.5 py-0.5 text-sm font-medium text-primary-foreground"
                      >
                        {name}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleToLocale(code);
                          }}
                          className="opacity-80 hover:opacity-100"
                        >
                          <X className="size-3" />
                        </button>
                      </span>
                    );
                  })
                )}
              </div>
              {toOpen ? (
                <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
              ) : (
                <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
              )}
            </button>

            {toOpen && (
              <div className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-popover shadow-md">
                <div className="flex items-center gap-2 border-b border-border px-3 py-2">
                  <Search className="size-4 shrink-0 text-muted-foreground" />
                  <input
                    autoFocus
                    value={toSearch}
                    onChange={(e) => setToSearch(e.target.value)}
                    placeholder="Поиск"
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <div className="max-h-52 overflow-y-auto py-1">
                  {filtered.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      className="flex w-full items-center justify-between px-3 py-2.5 text-sm hover:bg-muted"
                      onClick={() => toggleToLocale(loc.code)}
                    >
                      {loc.name}
                      {toLocales.includes(loc.code) && (
                        <Check className="size-4 text-primary" />
                      )}
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <p className="px-3 py-4 text-center text-sm text-muted-foreground">
                      Ничего не найдено
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ModalFooter>
        <ModalClose asChild>
          <Button variant="outline" disabled={loading}>
            Отмена
          </Button>
        </ModalClose>
        <Button
          onClick={handleTranslate}
          disabled={loading || !draftId || toLocales.length === 0}
        >
          {loading ? "Перевожу..." : "Перевести"}
        </Button>
      </ModalFooter>
    </>
  );
}

function useClickOutside(
  ref: React.RefObject<HTMLElement | null>,
  handler: () => void,
) {
  React.useEffect(() => {
    function onMouseDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        handler();
      }
    }
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [ref, handler]);
}
