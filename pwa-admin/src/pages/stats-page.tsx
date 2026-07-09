import { PageTitle } from "@/components/page-title.tsx";
import { StatsChart } from "@/components/stats/chart";
import { AppPage } from "@/components/layout/AppPage.tsx";

export function StatsPage() {
  return (
    <AppPage className="@container/main">
      <PageTitle title="Статистика" withUnderline={true} />

      <StatsChart />
    </AppPage>
  );
}
