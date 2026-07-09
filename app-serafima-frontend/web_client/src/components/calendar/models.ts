import dayjs from 'dayjs';
import {
  CamundaCalendarFactData,
  CamundaCalendarPlanData,
  colorStatusValues,
  DfCalendarFactData,
  DfCalendarPlanData,
} from 'src/api/calendar/models';

export interface CalendarDay {
  date: dayjs.Dayjs;
  isShowAll?: boolean;
  isPreviousMonthDay?: boolean;
  isNextMonthDay?: boolean;
  dayNumber?: dayjs.Dayjs | string | number | Date | null | undefined;
  // четыре позиции ниже приходят либо с данными, либо пустым массивом
  df_catalogs: DfCalendarFactData[];
  df_plan_catalogs: DfCalendarPlanData[];
  camunda_reports: CamundaCalendarFactData[];
  plan_reports: CamundaCalendarPlanData[];
}

export interface SelectedInfo {
  date: number;
  currentMonthLabel: string;
  df_catalogs: DfCalendarFactData[];
  df_plan_catalogs: DfCalendarPlanData[];
  camunda_reports: CamundaCalendarFactData[];
  plan_reports: CamundaCalendarPlanData[];
}

export const monthOptions = [
  { value: 0, label: 'Январь' },
  { value: 1, label: 'Февраль' },
  { value: 2, label: 'Март' },
  { value: 3, label: 'Апрель' },
  { value: 4, label: 'Май' },
  { value: 5, label: 'Июнь' },
  { value: 6, label: 'Июль' },
  { value: 7, label: 'Август' },
  { value: 8, label: 'Сентябрь' },
  { value: 9, label: 'Октябрь' },
  { value: 10, label: 'Ноябрь' },
  { value: 11, label: 'Декабрь' },
];

export const daysOfWeek = ['Пн.', 'Вт.', 'Ср.', 'Чт.', 'Пт.', 'Сб.', 'Вс.'];

// todo - нужно ли будет использовать это в будущем?
export const availableDfTypes = [
  'df01',
  'df02',
  'df03',
  'df04',
  'df06',
  'df07',
  'df08',
];

export interface FilterCalendarProps {
  fioFilterArr: string[];
  sourcesFilterArr: string[];
  descriptionsArr: string[];
}

export interface StringInfo {
  cellStr: string;
  tooltipStr: string;
}

export const DocumentSideBarType = {
  changeDocument: 'Заменить документ',
  changeAllDocuments: 'Заменить документы',
  addDocument: 'Добавить документ',
  deleteDocument: 'Удалить документ',
} as const;

export const sourceTypesInfo = {
  plan: {
    title: 'План',
    key: colorStatusValues.plan,
    color: '#3B88EC',
    planBg: '#eaf5ff',
  },
  late: {
    title: 'Просрочка',
    key: colorStatusValues.late,
    lateBg: 'rgba(250, 204, 21, 0.08)',
    color: '#FACC15',
  },
  uncompleted: {
    title: 'Не выполнено',
    key: colorStatusValues.uncompleted,
    uncompletedBg: 'rgba(221, 63, 48, 0.08)',
    color: '#DD3F30',
  },
  completed: {
    title: 'Выполнено',
    key: colorStatusValues.completed,
    completedBg: 'rgba(32, 147, 114, 0.08)',
    color: '#209372',
  },
} as const;

export const planColor = sourceTypesInfo.plan.color;
export const { planBg } = sourceTypesInfo.plan;
export const completedColor = sourceTypesInfo.completed.color;
export const completedColorBg = sourceTypesInfo.completed.completedBg;
export const lateColor = sourceTypesInfo.late.color;
export const { lateBg } = sourceTypesInfo.late; // аналогично
export const uncompleted = sourceTypesInfo.uncompleted.color;
export const { uncompletedBg } = sourceTypesInfo.uncompleted;
