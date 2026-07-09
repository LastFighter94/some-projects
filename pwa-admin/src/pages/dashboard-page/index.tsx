import { DashboardCards } from "@/components/dashboard/cards";
import { DashboardChart } from "@/components/dashboard/chart";
import { DashboardTable } from "@/components/dashboard/table";
import { PeriodValue } from "@/lib/constants/period.ts";
import { AppPage } from "@/components/layout/AppPage";
import { useDashboardPage } from "./use-dashboard-page.ts";

export function DashboardPage() {
  const { cardsStats, pwasRows, campaignsRows, openPwas, openCampaigns } =
    useDashboardPage();

  return (
    <AppPage className="@container/main gap-4">
      <DashboardCards cards={cardsStats.cards} />

      <DashboardChart
        title="Переходы и установки"
        defaultPeriod={PeriodValue.YEAR}
      />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <DashboardTable
          title="Последние PWA"
          actionLabel="Все PWA"
          items={pwasRows}
          onActionClick={openPwas}
        />
        <DashboardTable
          title="Последние рассылки"
          actionLabel="Все рассылки"
          items={campaignsRows}
          onActionClick={openCampaigns}
        />
      </div>
    </AppPage>
  );
}
