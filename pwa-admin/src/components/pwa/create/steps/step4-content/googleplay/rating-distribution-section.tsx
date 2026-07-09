import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";

const STARS: {
  key: "star5" | "star4" | "star3" | "star2" | "star1";
  label: string;
}[] = [
  { key: "star5", label: "5" },
  { key: "star4", label: "4" },
  { key: "star3", label: "3" },
  { key: "star2", label: "2" },
  { key: "star1", label: "1" },
];

export function RatingDistributionSection() {
  const { step4, setStep4 } = usePwaCreateStore();
  const dist = step4.googleplay.ratingDistribution;

  function patchDist(key: keyof typeof dist, value: number) {
    setStep4({
      googleplay: {
        ...step4.googleplay,
        ratingDistribution: { ...dist, [key]: value },
      },
    });
  }

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <div className="flex flex-col gap-3">
        <h3 className="text-xl font-semibold text-foreground">
          Распределение оценок
        </h3>
        <p className="text-sm text-muted-foreground">
          Задайте значения от 0 до 1 для каждой оценки — используются для
          диаграммы в Google Play
        </p>
      </div>

      <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      <div className="flex flex-col gap-3">
        {STARS.map(({ key, label }) => (
          <div key={key} className="flex items-center gap-4">
            <span className="w-4 shrink-0 text-right text-base text-muted-foreground">
              {label}
            </span>
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={[dist[key]]}
              onValueChange={([v]) => patchDist(key, v)}
              className="flex-1"
            />
            <span className="w-10 shrink-0 text-right text-base text-primary">
              {dist[key].toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
