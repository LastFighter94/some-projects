import { Input } from "@/components/ui/input";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { PREVIEW_DEFAULT_RATING } from "@/components/pwa/create/phone-preview/preview-defaults";

export function RatingsSection() {
  const { step4, setStep4 } = usePwaCreateStore();

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background px-4 py-4 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground">
        Оценки и скачивания
      </h3>

      <div className="flex items-end gap-3">
        <div className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="ratings-section-rating"
            className="text-sm font-medium text-foreground"
          >
            Итоговая оценка
          </label>
          <Input
            id="ratings-section-rating"
            type="number"
            min={0}
            max={5}
            step={0.1}
            placeholder={String(PREVIEW_DEFAULT_RATING)}
            value={step4.rating === 0 ? "" : step4.rating}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setStep4({ rating: isNaN(v) ? 0 : v });
            }}
          />
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="ratings-section-rating-count"
            className="text-sm font-medium text-foreground"
          >
            Кол-во оценок
          </label>
          <Input
            id="ratings-section-rating-count"
            type="number"
            min={0}
            step={1}
            placeholder="0"
            value={step4.ratingCount === 0 ? "" : step4.ratingCount}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10);
              setStep4({ ratingCount: isNaN(v) ? 0 : v });
            }}
          />
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="ratings-section-downloads"
            className="text-sm font-medium text-foreground"
          >
            Кол-во скачиваний
          </label>
          <Input
            id="ratings-section-downloads"
            type="text"
            value={step4.downloadsCount}
            onChange={(e) => setStep4({ downloadsCount: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
