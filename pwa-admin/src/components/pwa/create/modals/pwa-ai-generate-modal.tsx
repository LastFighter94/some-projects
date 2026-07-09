import * as React from "react";
import { Sparkles } from "lucide-react";
import {
  Modal,
  ModalContent,
  ModalTitleRow,
  ModalHeader,
  ModalTitle,
  ModalFooter,
  ModalClose,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { aiGenerateContent } from "@/api/pwas";
import { toastError } from "@/lib/toast";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const BTN = "h-9 rounded-[10px] px-4 text-sm font-medium";

export function PwaAiGenerateModal({ open, onOpenChange }: Props) {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-[616px] bg-background">
        <AiGenerateForm onClose={() => onOpenChange(false)} />
      </ModalContent>
    </Modal>
  );
}

// Separate component so state initialises fresh on every open (Radix unmounts on close)
function AiGenerateForm({ onClose }: { onClose: () => void }) {
  const { step4, setStep4, setMeta, draftId } = usePwaCreateStore();

  const [name, setName] = React.useState(step4.appName);
  const [author, setAuthor] = React.useState(step4.publisher);
  const [description, setDescription] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function handleGenerate() {
    if (!draftId) return;
    setLoading(true);
    try {
      const parts = [
        name && `Название: ${name}`,
        author && `Автор: ${author}`,
        description,
      ].filter(Boolean);

      const { content } = await aiGenerateContent(draftId, {
        prompt: parts.join(". "),
      });

      setStep4({
        ...(content.app_name && { appName: content.app_name }),
        ...(content.publisher && { publisher: content.publisher }),
        ...(content.category && { category: content.category }),
        ...(content.age_rating && { ageRating: content.age_rating }),
        ...(content.main_description && {
          mainDescription: content.main_description,
        }),
      });
      if (content.app_name) {
        setMeta({ name: content.app_name });
      }

      onClose();
    } catch (e) {
      toastError(e, "Не удалось сгенерировать контент");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ModalHeader>
        <ModalTitleRow>
          <ModalTitle className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            Генерация контента с AI
          </ModalTitle>
        </ModalTitleRow>
      </ModalHeader>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-foreground">
            Название
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Название приложения"
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-foreground">Автор</label>
          <Input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Имя разработчика"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground">
            О приложении
          </label>
          <Textarea
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Расскажите о вашем приложении..."
            className="min-h-[80px]"
          />
        </div>
      </div>

      <ModalFooter>
        <ModalClose asChild>
          <Button variant="outline" className={BTN} disabled={loading}>
            Отмена
          </Button>
        </ModalClose>
        <Button
          className={BTN}
          onClick={handleGenerate}
          disabled={loading || !draftId}
        >
          {loading ? "Генерирую..." : "Сгенерировать"}
        </Button>
      </ModalFooter>
    </>
  );
}
