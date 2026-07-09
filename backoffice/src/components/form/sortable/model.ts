export type UiSortableRowWithId<T> = T & { clientDraggableId : string };

export enum UiSortableEvents {
  updateValue = 'update:value'
}
