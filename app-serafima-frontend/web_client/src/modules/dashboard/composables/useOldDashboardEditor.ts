import dayjs from 'dayjs';
import { useMainStore } from 'src/stores/mainStore';
import { useStorageStore } from 'stores/storageStore';
import {
  DashboardSchema,
  DashboardBaseSchema,
} from 'src/modules/dashboard/types/oldDashboardModels';
import { computed } from 'vue';

export function useDashboardEditor() {
  const mainStore = useMainStore();
  const storageStore = useStorageStore();

  const defaultDashboardOverride = {
    tabs: [],
    pages: [],
    widgets: {},
    status: {
      tabs: false,
      pages: [],
      widgets: false,
    },
  };

  function generateMeta(id: number) {
    const user = mainStore.getUserInfo;
    if (!user) return null;

    const { login } = user;
    const name = `${user.last_name} ${user.first_name} ${user.patronymic}`;
    const email = user.email || user.work_email;
    return {
      updated_at: dayjs().unix().toString(),
      updated_by: name,
      login,
      email,
      id,
    };
  }

  function createBackup(dashboardData: DashboardSchema) {
    // Бекап данных на 100 позиций
    const backupNumber = (dashboardData.meta?.id || 0) % 100;
    const backupName = `dashboard-backup-${backupNumber}`;
    storageStore.save(backupName, dashboardData);
  }

  const investId = computed(() => mainStore.investmentProjectId);

  function normalizeDashboardData(
    data: DashboardSchema,
    id: number,
  ): DashboardSchema {
    const result = JSON.parse(JSON.stringify(data));
    result.override ??= {};
    result.override[id] ??= defaultDashboardOverride;
    return result;
  }

  function getViewedDashboard(
    dashboardData: DashboardSchema,
  ): DashboardBaseSchema {
    const dashboard: DashboardBaseSchema = { tabs: [], pages: [], widgets: {} };
    const id = mainStore.investmentProjectId;
    const commonData = dashboardData;
    const overrideData = dashboardData.override?.[id];
    const overrideStatus = overrideData?.status || {
      ...defaultDashboardOverride.status,
    };

    dashboard.tabs =
      (overrideStatus.tabs ? overrideData?.tabs : commonData?.tabs) ?? [];
    const overrideStatusPages = overrideStatus.pages?.length
      ? overrideStatus.pages
      : [];
    dashboard.pages = dashboard.tabs.map((tab) => ({
      name: tab.value,
      items: overrideStatusPages?.includes(tab.value)
        ? (overrideData?.pages?.find((el) => el.name === tab.value)?.items ??
          [])
        : (commonData?.pages?.find((el) => el.name === tab.value)?.items ?? []),
    }));
    // (overrideStatus.pages ? overrideData?.pages : commonData?.pages) ?? [];
    dashboard.widgets =
      (overrideStatus.widgets ? overrideData?.widgets : commonData.widgets) ??
      {};

    return dashboard;
  }

  return {
    generateMeta,
    createBackup,
    getViewedDashboard,
    normalizeDashboardData,
    defaultDashboardOverride,
    investId,
  };
}
