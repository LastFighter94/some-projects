interface UiDraggableTreeItemData {
  [key: string]: any
}

export type UiDraggableTreeItem<T> = {
  [K in keyof T]: T[K]
} & UiDraggableTreeItemData & {
  children?: Array<UiDraggableTreeItem<T>>
}

export enum UiDraggableTreeEvents {
  updateSort = 'update-sort',
  doubleClick = 'double-click'
}

export enum UiDraggableTreeAlign {
  top = 'top',
  center = 'center',
}
