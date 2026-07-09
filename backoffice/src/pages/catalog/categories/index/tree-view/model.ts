import { CategoryShortDto } from '@/api/generated/category';

export enum CategoryTreeViewEvents {
  delete = 'delete'
}

export interface CategoryTreeViewSortParams {
  node: CategoryShortDto
  parentNode: CategoryShortDto
  sortIndex: number
}
