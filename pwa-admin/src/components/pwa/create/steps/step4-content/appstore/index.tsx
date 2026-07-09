import { MainFieldsSection } from "./main-fields-section";
import { WhatsNewSection } from "./whats-new-section";
import { AccessibilitySection } from "./accessibility-section";
import { InformationSection } from "./information-section";

export function AppstoreTab() {
  return (
    <div className="flex flex-col gap-4 py-5">
      <MainFieldsSection />
      <WhatsNewSection />
      <AccessibilitySection />
      <InformationSection />
    </div>
  );
}
