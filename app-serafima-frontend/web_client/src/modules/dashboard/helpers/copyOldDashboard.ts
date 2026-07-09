import { useDashboardEditor } from 'src/modules/dashboard/composables/useOldDashboardEditor';
import { useStorageStore } from 'stores/storageStore';
import { DashboardBaseSchema } from 'src/modules/dashboard/types/oldDashboardModels';
import { DashboardSchema, DashboardWidget } from '../types/dashboard';

export async function copyOldDashboard(
  id: string | number,
): Promise<DashboardSchema> {
  console.log('копируем для id', id);
  const dashboard: DashboardSchema = [];

  const storageStore = useStorageStore();
  await storageStore.load<DashboardSchema>('dashboard');
  const { getViewedDashboard, investId } = useDashboardEditor();

  let old: DashboardBaseSchema | null = null;
  if (storageStore.dashboard) {
    old = getViewedDashboard(storageStore.dashboard);
  }
  if (!old) {
    return dashboard;
  }

  const getContent = (component: string, uid: string) => {
    const widget = old?.widgets?.[uid];
    if (component === 'WidgetChart') {
      const first = widget?.[0];
      return first ? { ...first } : 'delete';
    }

    if (
      ['DashboardIFrameBox', 'DashboardIFrameBoxFullTab'].includes(component)
    ) {
      const first = widget
        ?.filter((w) => 'investProjectId' in w)
        ?.find(
          (w: unknown) =>
            (w as { investProjectId: number }).investProjectId ===
            investId.value,
        );
      if (first && 'url' in first) {
        return { url: first.url };
      }
      return 'delete';
    }

    if (['WidgetKgis'].includes(component)) {
      const first = widget
        ?.filter((w) => 'investProjectId' in w)
        ?.find(
          (w: unknown) =>
            (w as { investProjectId: number }).investProjectId ===
            investId.value,
        );

      if (first && 'buttonUrl' in first && 'url' in first) {
        return { url: first.url, buttonUrl: first.buttonUrl };
      }
      return 'delete';
    }

    if (['WidgetLinks'].includes(component)) {
      const links = widget
        ?.filter((w) => 'investProjectId' in w)
        ?.filter(
          (w: unknown) =>
            (w as { investProjectId: number }).investProjectId ===
              investId.value ||
            !(w as { investProjectId: number }).investProjectId,
        )
        ?.map((w: unknown) => ({
          name: (w as { name: string }).name,
          url: (w as { url: string }).url,
          tab: (w as { tab: string }).tab,
        }));

      if (links?.length) {
        return { links };
      }
      return 'delete';
    }

    return {};
  };

  old?.tabs?.forEach((tab) => {
    if (tab.value.startsWith('dev-')) {
      return;
    }

    const page = old?.pages?.find((p) => p.name === tab.value)?.items ?? [];

    const children: DashboardWidget<unknown>[] = page
      ?.filter((item) => item.visible !== false)
      ?.map((item) => ({
        type: 'widget',

        uid: item.uid,
        label: item.title,
        content: getContent(item.component ?? '', item.uid),
        component: item.component ?? '',

        button: item.button,
        uploadData: item.uploadData,
        hidden: item.visible === false,
        permission: item.permission,
      }))
      .filter(
        (item) => item.content !== 'delete',
      ) as DashboardWidget<unknown>[];

    dashboard.push({
      uid: tab.value,
      label: tab.label,
      type: 'tab',
      view: tab.view,
      children,

      hidden: tab.visible === false,
      permission: tab.permission,
    });
  });

  console.log('old', old);

  return dashboard;
}
