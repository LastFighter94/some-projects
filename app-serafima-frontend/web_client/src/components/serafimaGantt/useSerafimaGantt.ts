import {
  getMinDate,
  getMaxDate,
} from 'src/components/serafimaGantt/serafimaGantt';
import { GanttItem } from 'src/api/models';
import { ref } from 'vue';

import {
  SerafimaGanttRow,
  RowState,
  // Precision,
} from 'src/components/serafimaGantt/models';

export function useSerafimaGantt() {
  const rowState = ref<RowState>({});
  function getGanttRowMeta(item: GanttItem) {
    const stateItem = rowState.value?.[item.id];
    return {
      level: item.level,
      parentId:
        item.parent_id && item.id !== item.parent_id
          ? String(item.parent_id)
          : undefined,
      expanded: stateItem?.expanded ?? true,
      haveChildren: stateItem?.haveChildren ?? true,
    };
  }

  function getGanttRow(item: GanttItem) {
    const begin =
      getMinDate(item.started_plan, item.started_fact, item.started_predict) ??
      '';
    const end =
      getMaxDate(
        item.finished_plan,
        item.finished_fact,
        item.finished_predict,
      ) ?? '';

    const meta = getGanttRowMeta(item);

    return {
      id: String(item.id),
      begin,
      end,
      label: item.operation_name,
      raw: item,
      meta,
    };
  }

  function scrollToBar(id: string, offset = 450) {
    const currentTimeElement = document.querySelector(`#bar-wrapper-${id}`);
    const wrapper = document.querySelector('.serafima-gantt-content-wrapper');

    if (currentTimeElement && wrapper) {
      const elementRect = currentTimeElement.getBoundingClientRect();

      wrapper?.scrollTo({
        left: wrapper.scrollLeft + elementRect.left - offset,
        behavior: 'smooth',
      });
    }
  }

  function toggleExpanded(row: SerafimaGanttRow) {
    const currentExpanded = row.meta.expanded;
    const currentState = rowState.value?.[row.id] ?? {};

    rowState.value[row.id] = {
      ...currentState,
      expanded: !currentExpanded,
    };
  }

  function getVisibleRows(rows: Array<SerafimaGanttRow>) {
    const hidden: Array<string> = [];

    rows.forEach((row) => {
      const parent = rows?.find((el) => el.id === row.meta.parentId);
      if (parent && (!parent.meta.expanded || hidden.includes(parent.id))) {
        hidden.push(row.id);
      }
    });

    return rows.filter((el) => !hidden.includes(el.id));
  }

  return {
    getGanttRow,
    scrollToBar,
    toggleExpanded,
    getVisibleRows,
    getMinDate,
    getMaxDate,
    getGanttRowMeta,
    rowState,
  };
}
