export interface WidgetIFrameSchema {
  investProjectId: number;
  url: string;
}
export interface WidgetChartSchema {
  component: string;
}
export type WidgetSchema = WidgetIFrameSchema | WidgetChartSchema;

type UidWidget = string;
type UidTab = string;
type InvestProjectId = number;

export interface DashboardTab {
  label: string;
  value: UidTab;
  view?: 'default' | '5-3-5';
  visible?: boolean;
  permission?: string;
}

export interface DashboardPageItem {
  uid: UidWidget;
  title: string;
  component?: string;
  visible?: boolean;
  button?: string;
  permission?: string;
  uploadData?: string;
}

export interface DashboardBaseSchema {
  tabs: Array<DashboardTab>;
  pages: Array<{
    name: UidTab;
    items: Array<DashboardPageItem>;
  }>;
  widgets: Record<UidWidget, Array<WidgetSchema>>;
}

export interface DashboardOverrideStatus {
  tabs: boolean;
  pages: UidTab[];
  // widgets: UidWidget[]; // TODO: в случае необходимости сделать по аналогии с pages
  widgets: boolean;
}

export interface DashboardSchema extends DashboardBaseSchema {
  override: Record<
    InvestProjectId,
    DashboardBaseSchema & {
      status: DashboardOverrideStatus;
    }
  >;

  meta: {
    updated_at: string;
    updated_by: string;
    login: string;
    email: string;
    id: number;
  };
}
