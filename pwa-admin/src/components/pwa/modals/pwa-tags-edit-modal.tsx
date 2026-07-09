import * as React from "react";
import {
  Modal,
  ModalContent,
  ModalTitleRow,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
  ModalClose,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTags } from "@/hooks/use-tags";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialTags: string[];
  loading?: boolean;
  onSave: (tags: string[]) => void;
};

const BTN = "h-9 rounded-[10px] px-4 text-sm font-medium";

function TagsEditForm({
  initialTags,
  availableTags,
  loading,
  onSave,
}: {
  initialTags: string[];
  availableTags: string[];
  loading?: boolean;
  onSave: (tags: string[]) => void;
}) {
  const [selected, setSelected] = React.useState(initialTags);

  const toggleTag = (tag: string) => {
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  return (
    <>
      <ModalHeader>
        <ModalTitleRow>
          <ModalTitle>Изменить теги</ModalTitle>
        </ModalTitleRow>
        <ModalDescription>Выберите теги для этой PWA</ModalDescription>
      </ModalHeader>

      <div className="flex flex-wrap gap-2 py-2">
        {availableTags.length === 0 ? (
          <p className="text-sm text-muted-foreground">Нет доступных тегов</p>
        ) : (
          availableTags.map((tag) => {
            const isSelected = selected.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={cn(
                  "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                  isSelected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-muted/50 text-foreground/80 hover:bg-muted",
                )}
              >
                {tag}
              </button>
            );
          })
        )}
      </div>

      <ModalFooter>
        <ModalClose asChild>
          <Button variant="outline" className={BTN} disabled={loading}>
            Отмена
          </Button>
        </ModalClose>
        <Button
          className={BTN}
          onClick={() => onSave(selected)}
          disabled={loading}
        >
          {loading ? "Сохранение..." : "Сохранить"}
        </Button>
      </ModalFooter>
    </>
  );
}

export function PwaTagsEditModal({
  open,
  onOpenChange,
  initialTags,
  loading,
  onSave,
}: Props) {
  const availableTags = useTags();
  const tagsKey = initialTags.join("\0");

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="bg-background">
        {open ? (
          <TagsEditForm
            key={tagsKey}
            initialTags={initialTags}
            availableTags={availableTags}
            loading={loading}
            onSave={onSave}
          />
        ) : null}
      </ModalContent>
    </Modal>
  );
}
