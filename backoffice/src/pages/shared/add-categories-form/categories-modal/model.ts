import { CategoryShortDto } from '@/api/generated/category';

export enum AddCategoriesModalFormEvents {
  updateVisible = 'update:visible',
  updateValues = 'update:values'
}

export interface TreeItem extends CategoryShortDto {
  children: TreeItem[]
}
