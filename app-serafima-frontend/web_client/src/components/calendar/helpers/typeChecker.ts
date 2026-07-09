import {
  CamundaCalendarFactData,
  CamundaCalendarPlanData,
  DfCalendarFactData,
  DfCalendarPlanData,
} from 'src/api/calendar/models';

type CommonItemProperties = {
  id: number;
  type?: string;
  isShowData?: boolean;
  color_status: string;
};

// Extend the Item type with common properties
export type Item =
  | (DfCalendarFactData & CommonItemProperties)
  | (DfCalendarPlanData & CommonItemProperties)
  | (CamundaCalendarFactData & CommonItemProperties)
  | (CamundaCalendarPlanData & CommonItemProperties);

// Type guard functions to distinguish between Item types - для того чтобы в будущем проверить наверняка - просто
// прописать через '&&' побольше ключей
export const isDfCalendarFactData = (item: Item): item is DfCalendarFactData =>
  'row_df_data' in item;

export const isDfCalendarPlanData = (item: Item): item is DfCalendarPlanData =>
  'source_department' in item && !('row_df_data' in item);

export const isCamundaCalendarFactData = (
  item: Item,
): item is CamundaCalendarFactData => 'camunda_docs' in item;

export const isCamundaCalendarPlanData = (
  item: Item,
): item is CamundaCalendarPlanData =>
  'file_name' in item && 'description' in item;
