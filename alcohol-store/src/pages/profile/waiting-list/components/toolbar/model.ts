import { ref } from 'vue';

export type toolbarTypes = 'default' | 'primary';

export interface IModalFilters {
  id: number;
  text: string;
  selected: boolean;
}

export const modalFilters = ref<IModalFilters[]>([
  { id: 0, text: 'Вино', selected: false },
  { id: 1, text: 'Безалкогольные напитки', selected: false },
  { id: 2, text: 'Крепкий алкоголь', selected: false },
  { id: 3, text: 'Слабоалкогольные напитки', selected: false },
  { id: 4, text: 'Снеки', selected: false },
  { id: 5, text: 'Продукты', selected: false },
  { id: 6, text: 'Посуда', selected: false },
  { id: 7, text: 'Табачная продукция', selected: false },
  { id: 8, text: 'Акции', selected: false },
]);
