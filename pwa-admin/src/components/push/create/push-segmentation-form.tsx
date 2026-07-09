import { PushSegmentationChart } from "./sections/push-segmentation-chart";
import { PushSegmentationFilters } from "./sections/push-segmentation-filters";
import { PushSegmentationBehavior } from "./sections/push-segmentation-behavior";
import { useCampaignAudiencePreview } from "@/hooks/use-campaign-audience-preview";

/** Монтируется сразу (родительский таб с forceMount); пишет только поля сегментации в сторе. */
export function PushSegmentationForm() {
  const { data, loading, error } = useCampaignAudiencePreview([
    "ios",
    "android",
  ]);

  return (
    <div className="flex flex-col gap-6">
      <PushSegmentationChart preview={data} loading={loading} error={error} />
      <PushSegmentationFilters />
      <PushSegmentationBehavior />
    </div>
  );
}
