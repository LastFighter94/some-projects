import type { MonitoringSettings } from "@/features/monitoring-settings/model/types";
import { MonitoringSettingsDropdown } from "@/features/monitoring-settings/ui/monitoring-settings-dropdown";
import { NotificationSettingsDropdown } from "@/features/notification-settings/ui/notification-setting-dropdown";
import { Button } from "@/shared/ui/kit/button";
import { Text } from "@/shared/ui/typography/text";
import { Bell, ChartNoAxesCombined, Download } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const AggregationHeader = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<MonitoringSettings>({});

  return (
    <div className="flex justify-between items-center">
      <Text size="xl" weight="semibold">
        Aggregation
      </Text>

      <div className="flex gap-[8px]">
        <Button onClick={() => navigate("/download")} variant="pagination" size="default">
          <Download /> Domains update
        </Button>

        <MonitoringSettingsDropdown
          value={settings}
          onChange={setSettings}
          onReset={() => setSettings({})}
          onSave={() => {
            // TODO API SAVE
            console.log("SAVE", settings);
          }}
          trigger={
            <Button variant="pagination" size="default">
              <ChartNoAxesCombined /> Monitoring settings
            </Button>
          }
        />

        <NotificationSettingsDropdown
          trigger={
            <Button variant="pagination" size="default">
              <Bell /> Notification settings
            </Button>
          }
          onReset={() => console.log("reset")}
          onSave={() => console.log("save")}
        />
      </div>
    </div>
  );
};
