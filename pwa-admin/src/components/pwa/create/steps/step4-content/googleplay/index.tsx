import { RatingDistributionSection } from "./rating-distribution-section";
import { DataSafetySection } from "./data-safety-section";

export function GooglePlayTab() {
  return (
    <div className="flex flex-col gap-4 py-5">
      <RatingDistributionSection />
      <DataSafetySection />
    </div>
  );
}
