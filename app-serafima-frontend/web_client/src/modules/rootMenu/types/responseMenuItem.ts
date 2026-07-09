export interface ResponseMenuItem {
  object_id: number;
  object_label: string;
  object_code: string | null;
  object_type: string;
  object_description: string | null;
  children?: ResponseMenuItem[];
  serafima_id: number | null;
  serafima_table: null | 'serafima.investment_projects' | 'serafima.clusters';
}
