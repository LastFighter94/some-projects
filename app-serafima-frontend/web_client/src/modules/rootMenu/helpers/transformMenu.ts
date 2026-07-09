import { ResponseMenuItem } from 'src/modules/rootMenu/types/responseMenuItem';
import type { MenuNode } from 'src/modules/rootMenu/types/menuNode';

const MAX_HIERARCHY_LEVEL = 7;

export function transformMenu(
  items: ResponseMenuItem[],
  level = 0,
  parentUid = '',
): MenuNode[] {
  return items.map((item) => {
    const typesMap = {
      'serafima.investment_projects': 'invest',
      'serafima.clusters': 'cluster',
    } as const;
    const type =
      item.serafima_table && item.serafima_table in typesMap
        ? typesMap[item.serafima_table]
        : 'id';
    const prefix = type === 'invest' ? '' : `${type}-`;
    const uid = `${prefix}${item.serafima_id || item.object_id}`;

    return {
      id: item.serafima_id || item.object_id,
      objectId: item.object_id,
      uid,
      type,
      label: item.object_label,
      level,
      children: item.children
        ? transformMenu(item.children, level + 1, uid)
        : [],
      parentUid,
      lazy: !item.children?.length && level < MAX_HIERARCHY_LEVEL,
    };
  });
}
