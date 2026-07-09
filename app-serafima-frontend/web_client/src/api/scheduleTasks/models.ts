export const actions = {
  edit: 'edit',
  copy: 'copy',
  delete: 'delete',
};

export const SCHEDULE_TASK_TYPES = [
  {
    label: 'Рабочий день',
    value: 'working_day',
  },
  {
    label: 'Число месяца (производственный календарь)',
    value: 'month_date_calendar',
  },
  {
    label: 'Число месяца',
    value: 'month_date',
  },
];

export const SCHEDULE_TASK_PERIODS = [
  {
    label: 'Ежемесячно',
    value: 'monthly',
  },
  {
    label: 'Ежеквартально',
    value: 'quarterly',
  },
];

export const SCHEDULE_TASK_SOURCES = [
  {
    label: 'Загрузка документа',
    value: 'uploaded_document',
  },
  {
    label: 'Интеграция с системой',
    value: 'integration_exchange',
  },
  {
    label: 'Ссылка на источник',
    value: 'source_link',
  },
  {
    label: 'Любой',
    value: 'any',
  },
];

export interface IUserData {
  id: number;
  full_name: string;
}

export interface IScheduleTask {
  id?: number;
  monitoring_catalog?: {
    id: number;
  };
  responsibilities?: {
    id: number;
  }[];
  owners?: {
    id: number;
  }[];
  task_name: string;
  type: 'working_day' | 'month_date_calendar' | 'month_date' | null;
  period: 'monthly' | 'quarterly' | null;
  base_start_day: string;
  base_end_day: string;
  nth_working_day: string;
  duration_days: string;
  monitoring_catalog_id: number | null;
  is_required: boolean | null;
  data_source:
    | 'uploaded_document'
    | 'integration_exchange'
    | 'source_link'
    | 'any'
    | null;
  source_details: string;
  responsible_user_ids: number[];
  owner_user_ids: number[];
  file_path: string | null;
  update_method: string;
}

export interface IScheduleTaskResponse extends IScheduleTask {
  responsibilities: IUserData[];
  owners: IUserData[];
  start_date: string;
  plan_end_date: string;
  monitoring_catalog: {
    id: number;
    full_name: string;
  };
}

export type MenuAction = keyof typeof actions;
