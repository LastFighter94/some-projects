import { SettingsHeader } from "@/widgets/settings-header/ui/SettingsHeader";
import { SettingsList } from "@/widgets/settings-list/ui/SettingsList";

export default function SettingsPage() {
  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_1fr] gap-y-[10px]">
      <SettingsHeader />
      <SettingsList />
    </div>
  );
}
