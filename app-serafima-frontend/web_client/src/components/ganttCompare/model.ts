import { GanttItem } from 'src/api/models';

export interface CompareGanttItem {
  compare_monitoring?: string;
  compare_started_fact?: string;
  compare_finished_fact?: string;
}

export type GanttItemWithCompare = GanttItem & CompareGanttItem;
