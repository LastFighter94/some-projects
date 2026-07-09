import { CategoryUpdateRequest } from '@/api/generated/category';

export enum CategoryPageTypes {
  productsPage = 'PRODUCT_TILE', // Товарная плитка
  breedingPage = 'SPREADING_PAGE' // Разводящая страница
}

export type CategoryPageForm = CategoryUpdateRequest & {
  id: string
  rootId: string
  seoText: string
  // то что снизу должно будет замениться потом на нормальные поля - когда они появтся на бекенде
  attributeGroups: Array<string>
  font: string
  fontHover: string
}
