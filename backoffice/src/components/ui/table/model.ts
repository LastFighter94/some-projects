// import { DefineComponent } from 'vue';

export type UiTableColumn = {
  label: string, // наименование поля
  field?: keyof UiTableRow, // ключ как рисовать поле
  renderField?: (row: any, index: number) => string | number | undefined, // функция по которой можно преобразовать данные и вернуть в нужном формате
  renderComponent?: any // DefineComponent - передаем vue компонент,
  fieldType?: UiTableFieldType, // можно из заготовленных компонентов (для этого надо будет прокачивать саму таблицу)
  props?: Record<string, any> | ((row: any) => Record<string, any>),
  fieldArgs?: object,
  width?: string, // ширина колонки default minmax(150px, 1fr)
  align?: 'left' | 'right' | 'center', // выравнивание колонки (left, right, center)
  sortKey?: string, // ключ сортировки - created_at
  eventName?: string, // название эвента для renderField
  visible?: boolean, // отображать ли колонку по дефолту default true
}

export enum UiTableFieldType {
  string = 'string',
  chip = 'chip',
  checkbox = 'checkbox'
}

export type UiTableRow = {
  [key: string | symbol]: any,
  disabledTableRow?: boolean // если true - задисейблим строку и чекбокс
}

export type UiTableRowWithId = UiTableRow & {
  clientTableId: string
}

export enum UiTableSortDirection {
  asc = 'asc',
  desc = 'desc'
}

export interface UiTableSort {
  key: string,
  direction: UiTableSortDirection
}

export interface UiTableSortEmpty {
  [key: string]: any,
}

export enum UiTableEvents {
  edit = 'edit',
  delete = 'delete',
  customContextMenuEvent = 'custom-context-menu-event',
  updatePageSize = 'update:page-size',
  updatePage = 'update:page',
  updateSelectedRows = 'update:selected-rows',
  updateRow = 'update:row',
  updateSort = 'update:sort',
  showContextMenu = 'show-context-menu'
}

export interface UiTableCustomizedColumn {
  visible: boolean
  label: UiTableColumn['label']
  field: UiTableColumn['field']
}

export enum UiTableViews {
  primary = 'primary',
  secondary = 'secondary',
  tertiary = 'tertiary',
}
