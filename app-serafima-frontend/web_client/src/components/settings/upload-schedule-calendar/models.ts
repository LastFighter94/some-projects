export type ScheduleTableItem = {
  id: string | number;
  date: string;
  object_type: string;
  object_name: string;
  department: string;
  responsible: Array<{ name: string; email: string }>;
  owners: Array<{ name: string; email: string } | string>;
};
