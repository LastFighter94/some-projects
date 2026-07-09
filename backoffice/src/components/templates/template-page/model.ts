import { AxiosPromise, AxiosResponse, CancelToken } from 'axios';
import { UiTableContextItemMenuProps, UiTableContextMenuProps } from '@/components/ui/table/context-menu/model.ts';
import { UiTableColumn, UiTableSort, UiTableSortEmpty } from '@/components/ui/table/model.ts';
import { RouterNames } from '@/router/model.ts';
import { BreadcrumbItem } from '@/components/ui/breadcrumbs/model.ts';

export enum TemplatePageEvents {
  updateSearch = 'update:search',
  updatePageSize = 'update:page-size',
  updateSort = 'update:sort',
  updateActivePage = 'update:active-page',
  updateFilters = 'update:filter',
  deletedItem = 'deleted:item',
  deletedItems = 'deleted:items',
  edit = 'edit',
  delete = 'delete',
  customContextMenuEvent = 'custom-context-menu-event',
  showContextMenu = 'show-context-menu',
}

export interface FilterType {
  [key: string]: any
}

export interface TemplatePageRouteObject {
  name: RouterNames,
  params?: {
    id: string
  }
}

export interface Props<K, T> {
  /**
   * Ключ id у rows для таблицы
   */
  tableRowKey?: string
  /**
   * Функция которая формирует ссылку на страницу
   */
  routePath: (row?: K) => TemplatePageRouteObject
  /**
   * Колонки таблицы
   */
  tableColumns: Array<UiTableColumn>
  /**
   * Фильтра таблицы
   */
  filter: T,
  /**
   * Строка поиска
   */
  search: string | undefined
  /**
   * Placeholder Строки поиска
   */
  searchPlaceholder?: string
  /**
   * Сколько строк отображать на странице
   */
  pageSize: number
  /**
   * Сортировка v-model:sort
   */
  sort?: UiTableSort | UiTableSortEmpty,
  /**
   * Сортировка v-model:sort
   */
  activePage?: number,
  /**
   * Функция-запрос для удаления элементов
   */
  // eslint-disable-next-line vue/require-default-prop
  deleteRows?: (rows: K[] | K) => AxiosPromise<any> | Promise<AxiosResponse<void, any>>
  /**
   * Функция-запрос данных для таблицы
   */
  loadTable: (activePage: number, cancelToken: CancelToken) => AxiosPromise<any>
  /**
   * Пропсы для контекстного меню у строк
   */
  tableContextMenu?: UiTableContextMenuProps,
  /**
   * Айтемы для контекстного меню у строк
   */
  tableContextMenuItems?: UiTableContextItemMenuProps[],
  /**
   * Показывать кнопку добавления
   */
  canAddRows?: boolean

  /**
   * Показывать кнопку удаления
   */
  canDeleteRows?: boolean

  /**
   * Возможность настраивать таблицу
   */
  canCustomize?: boolean

  /**
   * Можно выбирать колонки чекбоксом
   */
  canSelectRow?: boolean

  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId?: string

  /**
   * Хлебные крошки
   */
  breadcrumbs?: Array<BreadcrumbItem>

  /**
   * Тайтл для одиночного удаления
   */
  deleteTitle?: string
  /**
   * Тайтл для массового удаления
   */
  massDeleteTitle?: string
}
