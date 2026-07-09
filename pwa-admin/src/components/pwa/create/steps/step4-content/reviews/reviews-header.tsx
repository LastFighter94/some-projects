import { Info, Sparkles } from "lucide-react";
import { Switch } from "@/components/ui/switch";

type Props = {
  autoDate: boolean;
  onAutoDateChange: (v: boolean) => void;
  onAiClick: () => void;
};

export function ReviewsHeader({
  autoDate,
  onAutoDateChange,
  onAiClick,
}: Props) {
  return (
    <div className="flex w-[600px] flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-foreground">
            Автоподстановка актуальных дат
          </span>
          <Switch checked={autoDate} onCheckedChange={onAutoDateChange} />
        </div>

        <button
          type="button"
          onClick={onAiClick}
          className="inline-flex h-8 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground shadow-xs"
        >
          <Sparkles className="size-3" />
          AI генерация отзывов
        </button>
      </div>

      <div className="flex items-start gap-2 rounded-lg border-2 border-input bg-[#F4F6F9] dark:bg-muted p-3">
        <Info className="mt-0.5 size-3 shrink-0 text-primary" />
        <p className="text-base leading-snug text-primary">
          Отзывы общие для iOS и Android. Поля Заголовок отображается только в
          App Store, Helpful count — только в Google Play.
        </p>
      </div>
    </div>
  );
}
