export enum I13nSkeletPageEvents {
  updateSearch = 'update:search',
  updatePageSize = 'update:page-size',
  savedItem = 'saved:item',
  deletedItem = 'deleted:item'
}

export interface FilterType {
  [key: string]: any
}
