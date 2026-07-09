import dayjs from 'dayjs';
import { GanttItem } from 'src/api/models';

export type Precision = 'day' | 'month' | 'year' | 'week';

export interface SerafimaGanttRow<T = GanttItem> {
  id: string;
  begin: string;
  end: string;
  label: string;
  raw: T;
  meta: {
    level?: number;
    parentId?: string;
    expanded?: boolean;
    haveChildren?: boolean;
  };
}

export interface SerafimaGanttChartRow<T = GanttItem>
  extends SerafimaGanttRow<T> {
  id: string;
  begin: string;
  end: string;
  label: string;
  raw: T;
  chart: {
    idx: number | string;
    begin: string;
    end: string;
    size: number;
    width: number;
    left: number;
    chartBegin: string;
    chartEnd: string;
  };
}

export interface ZoomSetting {
  baseZoom: 'day' | 'week' | 'month' | 'year';
  lowerZoom: 'day' | 'week' | 'month';
  upperZoom: 'day' | 'week' | 'month' | 'year';
  lowerFormat: string;
  upperFormat: string;
  lowerWidth: number;
}

export interface TimelineUnit {
  id: number;
  idx: number;
  time: dayjs.Dayjs;
  label: string;
  size: number;
  width: number;
}

export interface SerafimaGanttSettingsType {
  view: '1bar' | '2bars';
}

export type RowState = {
  [key: string]: {
    expanded: boolean;
    haveChildren: boolean;
  };
};
