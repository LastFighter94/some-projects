export type MonitoringSettings = {
  base_check_days?: number;
  expiry_soon_days?: number;
  expiry_near_check_days?: number;
  expiry_day_check_hours?: number;
  for_sale_spam_check_days?: number;
};

export type MonitoringSettingsDropdownProps = {
  title?: string;

  value: MonitoringSettings;
  onChange: (next: MonitoringSettings) => void;

  onSave?: () => void;
  onReset?: () => void;
  resetLabel?: string;
  saveLabel?: string;

  className?: string;
  contentClassName?: string;

  trigger: React.ReactNode;
};
