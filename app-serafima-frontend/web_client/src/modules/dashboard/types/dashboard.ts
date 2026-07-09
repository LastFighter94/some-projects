type UID = string;

interface DashboardItemBase {
  uid: UID;
  label: string;

  hidden?: boolean;
  permission?: string;
}

export interface DashboardWidget<T = unknown> extends DashboardItemBase {
  type: 'widget';
  component: string;
  content: T;

  uploadData?: string;
  button?: string;
}

export interface DashboardTab extends DashboardItemBase {
  type: 'tab';
  view?: string;
  props?: Record<string, unknown>;
  children: DashboardWidget[];
}

export type DashboardSchema = Array<DashboardTab>;

export interface DashboardMeta {
  updated_at: string;
  updated_by: string;
  login: string;
  email: string;
  id: number;
}

export interface StorageDashboardSchema {
  data: DashboardSchema;
  meta: DashboardMeta;
}
