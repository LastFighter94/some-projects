import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePushCreateStore } from "@/store/use-push-create-store";
import { useCampaignAudiencePreview } from "@/hooks/use-campaign-audience-preview";
import type { CampaignAudiencePlatform } from "@/api/campaign-audience";

type PlatformStats = {
  pwa: number;
  countries: number;
  subscribers: number;
};

function StatsCard({
  stats,
  loading,
  error,
}: {
  stats: PlatformStats;
  loading?: boolean;
  error?: Error | null;
}) {
  const rows = [
    { label: "PWA", value: loading ? "—" : stats.pwa },
    { label: "Стран", value: loading ? "—" : stats.countries },
    {
      label: "Подписч.",
      value: loading ? "—" : stats.subscribers.toLocaleString("ru-RU"),
    },
  ];

  return (
    <div className="flex flex-col gap-3 rounded-[10px] border border-[#E5E5E5] bg-white p-3 dark:border-border dark:bg-card">
      <p className="text-base font-medium text-[#0A0A0A] dark:text-foreground">
        Итог аудитории
      </p>
      {error && <p className="text-sm text-destructive">{error.message}</p>}
      <div className="flex flex-col gap-1.5">
        {rows.map((row, i) => (
          <React.Fragment key={row.label}>
            <div className="flex items-center justify-between">
              <span className="text-base text-[#0A0A0A] dark:text-foreground">
                {row.label}
              </span>
              <span className="text-base text-[#0A0A0A] dark:text-foreground">
                {row.value}
              </span>
            </div>
            {i < rows.length - 1 && (
              <div className="h-px w-full border-t border-[#E5E5E5] dark:border-border" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function NotificationPreview() {
  const {
    notificationTitle,
    notificationText,
    usePwaIcon,
    iconUrl,
    iconPreviewUrl,
  } = usePushCreateStore();

  const iconSrc = !usePwaIcon ? iconPreviewUrl || iconUrl || null : null;

  const title = notificationTitle || "Заголовок уведомления";
  const body = notificationText || "Текст уведомления";

  return (
    <div className="flex items-center rounded-[10px] border dark:border-[#222636] bg-[#F4F6F9] dark:bg-[#1A1D27] px-3 py-1 shadow-xs">
      <div className="flex w-full max-h-[40px] items-center gap-2 rounded-[10px] border dark:border-[#222636] bg-white dark:bg-[#0F1117] px-2 py-1.5">
        {!usePwaIcon && iconSrc ? (
          <img
            src={iconSrc}
            alt=""
            className="size-[17px] shrink-0 rounded-[5px] object-cover"
          />
        ) : (
          <div className="flex size-[17px] shrink-0 items-center justify-center rounded-[5px] bg-[#1B6B3A]">
            <span className="text-[5px] font-bold leading-none text-white">
              PWA
            </span>
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-[6.6px] font-medium leading-[10px] text-black dark:text-white">
            {title}
          </p>
          <p className="line-clamp-2 text-[6.6px] font-normal leading-[8px] text-[#737373]">
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

function PlatformStatsPanel({
  platform,
}: {
  platform: CampaignAudiencePlatform;
}) {
  const { data, loading, error } = useCampaignAudiencePreview([platform]);

  const stats: PlatformStats = {
    pwa: data.pwa_count,
    countries: data.country_count,
    subscribers: data.subscriber_count,
  };

  return <StatsCard stats={stats} loading={loading} error={error} />;
}

export function CommonPlatformStatistics() {
  return (
    <div className="w-[200px]">
      <Tabs defaultValue="ios" className="gap-3">
        <TabsList variant="pills" className="w-full">
          <TabsTrigger value="ios">IOS</TabsTrigger>
          <TabsTrigger value="android">Android</TabsTrigger>
        </TabsList>

        <NotificationPreview />

        <TabsContent
          value="ios"
          forceMount
          className="data-[state=inactive]:hidden"
        >
          <PlatformStatsPanel platform="ios" />
        </TabsContent>
        <TabsContent
          value="android"
          forceMount
          className="data-[state=inactive]:hidden"
        >
          <PlatformStatsPanel platform="android" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
