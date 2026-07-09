import * as React from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { ReviewsHeader } from "./reviews-header";
import { ReviewCard } from "./review-card";
import { PwaAiReviewsModal } from "@/components/pwa/create/modals/pwa-ai-reviews-modal";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { ReviewDraft } from "@/store/use-pwa-create-store";

const EMPTY_REVIEW: Omit<ReviewDraft, "sort_order"> = {
  author_name: "",
  review_date: "",
  rating: 5,
  title: "",
  text: "",
  helpful_count: 0,
  likes_count: 0,
  avatar_url: "",
  reply_author: "",
  reply_date: "",
  reply_text: "",
};

export function ReviewsTab() {
  const { step4, setStep4 } = usePwaCreateStore();
  const [autoDate, setAutoDate] = React.useState(true);
  const [aiReviewsOpen, setAiReviewsOpen] = React.useState(false);

  const nextId = React.useRef(
    step4.reviews.length === 0
      ? 0
      : Math.max(...step4.reviews.map((r) => r.sort_order)) + 1,
  );

  function handleAdd() {
    setStep4({
      reviews: [
        ...step4.reviews,
        { ...EMPTY_REVIEW, sort_order: nextId.current++ },
      ],
    });
  }

  function handleUpdate(index: number, patch: Partial<ReviewDraft>) {
    const next = step4.reviews.map((r, i) =>
      i === index ? { ...r, ...patch } : r,
    );
    setStep4({ reviews: next });
  }

  function handleRemove(index: number) {
    setStep4({ reviews: step4.reviews.filter((_, i) => i !== index) });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = step4.reviews.findIndex((r) => r.sort_order === active.id);
    const newIdx = step4.reviews.findIndex((r) => r.sort_order === over.id);
    if (oldIdx === -1 || newIdx === -1) return;
    setStep4({ reviews: arrayMove(step4.reviews, oldIdx, newIdx) });
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  return (
    <div className="flex flex-col gap-4 py-5">
      <PwaAiReviewsModal open={aiReviewsOpen} onOpenChange={setAiReviewsOpen} />
      <ReviewsHeader
        autoDate={autoDate}
        onAutoDateChange={setAutoDate}
        onAiClick={() => setAiReviewsOpen(true)}
      />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={step4.reviews.map((r) => r.sort_order)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-3">
            {step4.reviews.map((review, i) => (
              <ReviewCard
                key={review.sort_order}
                review={review}
                autoDate={autoDate}
                onUpdate={(patch) => handleUpdate(i, patch)}
                onRemove={() => handleRemove(i)}
                defaultExpanded={i === step4.reviews.length - 1}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        type="button"
        onClick={handleAdd}
        className="flex h-9 w-[600px] items-center justify-center gap-2 rounded-[10px] bg-primary text-white text-sm font-medium shadow-xs"
      >
        <Plus className="size-3.5" />
        Добавить отзыв
      </button>
    </div>
  );
}
