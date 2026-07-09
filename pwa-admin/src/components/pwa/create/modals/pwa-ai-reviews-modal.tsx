import * as React from "react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { aiGenerateReviews } from "@/api/pwas";
import { toastError } from "@/lib/toast";
import type { ReviewDraft } from "@/store/use-pwa-create-store";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PwaAiReviewsModal({ open, onOpenChange }: Props) {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-[624px] bg-background">
        <AiReviewsForm onClose={() => onOpenChange(false)} />
      </ModalContent>
    </Modal>
  );
}

function AiReviewsForm({ onClose }: { onClose: () => void }) {
  const { draftId, step4, setStep4 } = usePwaCreateStore();

  const [appName, setAppName] = React.useState(step4.appName);
  const [author, setAuthor] = React.useState(step4.publisher);
  const [count, setCount] = React.useState("5");
  const [about, setAbout] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function handleGenerate() {
    if (!draftId) return;
    const parsedCount = Math.min(50, Math.max(1, parseInt(count, 10) || 5));
    setLoading(true);
    try {
      const { reviews } = await aiGenerateReviews(draftId, {
        count: parsedCount,
        ...(about.trim() ? { prompt: about.trim() } : {}),
      });

      const nextId =
        step4.reviews.length === 0
          ? 0
          : Math.max(...step4.reviews.map((r) => r.sort_order)) + 1;

      const newReviews: ReviewDraft[] = reviews.map((r, i) => ({
        ...r,
        sort_order: nextId + i,
      }));

      setStep4({ reviews: [...step4.reviews, ...newReviews] });
      onClose();
    } catch (e) {
      toastError(e, "Не удалось сгенерировать отзывы");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ModalHeader>
        <ModalTitleRow>
          <ModalTitle>Генерация отзывов с AI</ModalTitle>
        </ModalTitleRow>
        <ModalDescription>
          Отзывы будут сгенерированы на языках выбранных Вами
        </ModalDescription>
      </ModalHeader>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-foreground">
            Название
          </label>
          <Input
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            placeholder="HotCasino"
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-foreground">Автор</label>
          <Input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="PWA constructor"
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-foreground">
            Количество отзывов
          </label>
          <Input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(e.target.value)}
            placeholder="5"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground">
            О приложении
          </label>
          <Textarea
            variant="outlined"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="Расскажите о вашем приложении..."
            className="min-h-[80px]"
          />
        </div>
      </div>

      <ModalFooter>
        <ModalClose asChild>
          <Button variant="outline" disabled={loading}>
            Отмена
          </Button>
        </ModalClose>
        <Button onClick={handleGenerate} disabled={loading || !draftId}>
          {loading ? "Генерирую..." : "Сгенерировать"}
        </Button>
      </ModalFooter>
    </>
  );
}
