import { EMPTY_DASHBOARD_STATS_MODEL } from "@/api/dashboard/models/dashboard-stats.model.ts";
import type { DashboardStatsModel } from "@/api/dashboard/models/dashboard-stats.model.ts";
import type { DashboardTableRowType } from "@/components/dashboard/table/types.ts";
import apiUtils from "@/lib/api/utils.ts";
import { PeriodValue } from "@/lib/constants/period.ts";
import { routes } from "@/lib/constants/routes.ts";
import { dateUtils } from "@/lib/utils/date.ts";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getDashboardStatsModel } from "@/api/dashboard";
import { getPwasModels } from "@/api/pwas.ts";
import type { ApiRangeParams } from "@/lib/api/types.ts";
import { getCampaignsModels } from "@/api/campaigns.ts";

export function useDashboardPage() {
  const navigate = useNavigate();

  const [cardsStats, setCardsStats] = useState<DashboardStatsModel>(
    EMPTY_DASHBOARD_STATS_MODEL,
  ); // Основные карточки

  const [pwasRows, setPwasRows] = useState<DashboardTableRowType[]>([]); // Последние PWA
  const [campaignsRows, setCampaignsRows] = useState<DashboardTableRowType[]>(
    [],
  ); // Последние рассылки

  useEffect(() => {
    void apiUtils.call(
      async () => {
        const range: ApiRangeParams = dateUtils.getRange(PeriodValue.WEEK);
        const statsModel = await getDashboardStatsModel(range);
        setCardsStats(statsModel);
      },
      {
        errorText: "Не удалось загрузить данные для карточек",
      },
    );

    void apiUtils.call(
      async () => {
        const pwasModels = await getPwasModels({ per_page: 4 });
        setPwasRows(pwasModels.map((item) => item.row));
      },
      {
        errorText: 'Не удалось загрузить "Последние PWA"',
      },
    );

    void apiUtils.call(
      async () => {
        const campaignsModels = await getCampaignsModels({ per_page: 4 });
        setCampaignsRows(campaignsModels.map((item) => item.row));
      },
      {
        errorText: 'Не удалось загрузить "Последние рассылки"',
      },
    );
  }, []);

  const openPwas = () => {
    navigate({ to: routes.pwa.list });
  };

  const openCampaigns = () => {
    navigate({ to: routes.push.list });
  };

  return {
    cardsStats,
    pwasRows,
    campaignsRows,
    openPwas,
    openCampaigns,
  };
}
