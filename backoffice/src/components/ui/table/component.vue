<template>
  <div :class="b({ view })">
    <div :class="b('container')">
      <div
        ref="refScrollerDiv"
        :class="b('grid-scroller')"
      >
        <div
          ref="refInnerDiv"
          :class="b('inner')"
        >
          <blockCoverLoader :visible="loading" :timeout="400" :size="60" />

          <div :class="b('head')" :style="columnsStyle">
            <div v-if="canSelectRow">
              <formCheckbox
                :value="isSelectAllRows"
                :disabled="singleChoose"
                @update:value="toggleSelectAll"
              />
            </div>
            <div
              v-for="column in visibleColumns"
              :key="column.label"
              :class="b('head-item', { align: column.align as string })">
              <ui-icon
                v-if="column.sortKey"
                :class="b('sort-icon', { blue: getIconName(column.sortKey) !== 'switch-vertical' })"
                :name="getIconName(column.sortKey)"
                :size="18"
                @click="onSortClicked(column.sortKey)"
              />
              {{ column.label }}
            </div>
            <div
              v-if="canCustomize || showContextMenu"
              :class="b('fixed-right', { setting: true, shadow: isVisibleShadow })"
            >
              <uiTooltip
                v-if="canCustomize"
                :text="$t('ui.table.settingTable')"
                :triggers="['hover']"
                :offset-cross="12"
                placement="bottom-end"
                width="auto"
              >
                <template #icon>
                  <ui-icon
                    :class="b('settings-icon')"
                    name="cog"
                    :size="20"
                    type="solid"
                    @click="isOpenSettingColumnsModal = true"
                  />
                </template>
              </uiTooltip>
            </div>
          </div>
          <div :class="b('body')">
            <template
              v-if="rowsWithId.length"
            >
              <div
                :class="b('body-row', { selected: isSelectedRow(row), disabled: (row.disabledTableRow || false) })"
                :style="rowStyle"
                v-for="(row, index) in rowsWithId"
                :key="row[rowKey] as string || row.clientTableId || index"
              >
                <div v-if="canSelectRow">
                  <formCheckbox
                    :value="isSelectedRow(row)"
                    :data-selenium-id="`checkbox-row-${index}`"
                    :data-row-key="row[rowKey] as string || row.clientTableId || index"
                    :disabled="row.disabledTableRow || false"
                    @update:value="toggleRow($event, row)"
                  />
                </div>

                <!--body by slot-->
                <template v-if="$slots.body">
                  <slot
                    name="body"
                    :row="row"
                    :columns="visibleColumns"
                  />
                </template>
                <!--body without slot-->
                <template v-else>
                  <div
                    v-for="(column, index2) in visibleColumns"
                    :key="`${row[rowKey]}_${index2}`"
                    @dblclick="onEdit(row)"
                    @click.middle.stop="onEdit(row, true)"
                    @click.ctrl.left="onEdit(row, true)"
                    :class="b('body-item', { align: column.align as string })"
                  >
                    <component
                      v-if="column.renderComponent"
                      :is="column.renderComponent"
                      :key="`renderComponent-${row[rowKey]}_${index2}`"
                      :row="row"
                      :field="column.field"
                      @update:row="emitUpdateRow"
                    />
                    <component
                      v-else-if="columnComponent(column)"
                      :is="columnComponent(column)"
                      :key="`columnComponent-${row[rowKey]}_${index2}`"
                      v-bind="propsComponent(column, row, index)"
                      @[column.eventName]="($event: any) => emitUpdateRow({
                        value: $event,
                        ...column,
                        row,
                      })"
                    />
                    <span v-else>
                      {{ renderField(row, column, index) }}
                    </span>
                  </div>
                </template>

                <div
                  v-if="showContextMenu"
                  :class="b('fixed-right', { shadow: isVisibleShadow, selected: isSelectedRow(row) })"
                >
                  <uiTableContextMenu
                    v-bind="contextMenu"
                    @delete="emitDelete(row)"
                    @edit="emitEdit(row, false)"
                    @show="onShowContextMenu(row)"
                    @hide="onHideContextMenu(row)"
                    @custom-context-menu-event="($event: string) => onCustomContextMenu($event, row)"
                  />
                </div>
              </div>
            </template>

            <div v-else :class="b('empty')">
              {{ emptyText }}
            </div>
          </div>
        </div>

        <slot name="footer" />
      </div>
    </div>

    <uiTablePagination
      v-if="showTablePaginator"
      :page="page"
      :page-size="pageSize"
      :total-pages="totalPages"
      :show-load-more-button="showLoadMoreButton"
      @update:page-size="emitUpdatePageSize"
      @update:page="emitUpdatePage"
    />

    <uiTableSettingColumnsModal
      v-if="isOpenSettingColumnsModal"
      :columns="customizedColumns"
      v-model:visible="isOpenSettingColumnsModal"
      @update:columns="updateCustomizedColumns"
    />
  </div>
</template>

<script setup lang="ts">
import { PropType, watch, computed, ref, onMounted, onBeforeUnmount, reactive, onBeforeMount } from 'vue';
import cloneDeep from 'lodash/cloneDeep';
import { useRoute } from 'vue-router';
import {
  UiTableColumn,
  UiTableRow,
  UiTableRowWithId,
  UiTableEvents,
  UiTableFieldType,
  UiTableCustomizedColumn,
  UiTableSort,
  UiTableSortEmpty,
  UiTableSortDirection,
  UiTableViews,
} from '@/components/ui/table/model.ts';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { uiTablePagination } from '@/components/ui/table/pagination';
import { uiChip } from '@/components/ui/chip';
import { translate } from '@/utils/i18n.ts';
import { uiTableContextMenu } from '@/components/ui/table/context-menu';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { formCheckbox } from '@/components/form/checkbox';
import { getHash } from '@/helpers';
import {
  UiTableContextItemMenuProps,
  UiTableContextMenuProps,
  UiTableContextMenuTrue,
} from '@/components/ui/table/context-menu/model.ts';
import { uiTooltip } from '@/components/ui/tooltip';
import { uiTableSettingColumnsModal } from '@/components/ui/table/setting-columns-modal';

const emit = defineEmits(Object.values(UiTableEvents));

const props = defineProps({
  /**
   * колонки таблицы
   */
  columns: {
    type: Array as PropType<Array<UiTableColumn>>,
    default: () => ([]),
  },
  /**
   * строки таблицы
   */
  rows: {
    type: Array as PropType<Array<UiTableRow>>,
    default: () => ([]),
  },
  /**
   * ключ для строки таблицы (например id)
   */
  rowKey: {
    type: String as PropType<keyof UiTableRow>,
    default: 'id',
  },
  /**
   * Сортировка v-model:sort
   */
  sort: {
    type: Object as PropType<UiTableSort | UiTableSortEmpty>,
    default: () => ({}),
  },
  /**
   * Активная страница v-model:page
   */
  page: {
    type: Number,
    default: 1,
  },
  /**
   * Всего страниц
   */
  totalPages: {
    type: Number,
    default: 1,
  },
  /**
   * Сколько отображать элементов на странице
   */
  pageSize: {
    type: Number,
    default: UiTablePaginations.ten,
  },
  /**
   * Показываем лоадер
   */
  loading: {
    type: Boolean,
    default: false,
  },
  /**
   * Можно настроить отображаемые колонки
   */
  canCustomize: {
    type: Boolean,
    default: false,
  },
  /**
   * У каждой строки отображается контекстное меню
   */
  showContextMenu: {
    type: Boolean,
    default: false,
  },
  /**
   * Пропсы для контекстного меню у строк
   */
  contextMenu: {
    type: Object as PropType<UiTableContextMenuProps>,
    default: () => UiTableContextMenuTrue,
  },

  tableContextMenuItems: {
    type: Array as PropType<Array<UiTableContextItemMenuProps>>,
    default: () => ([]),
  },
  /**
   * Можно выбирать колонки чекбоксом
   */
  canSelectRow: {
    type: Boolean,
    default: false,
  },
  /**
   * Массив выбранных строк
   */
  selectedRows: {
    type: Array as PropType<Array<UiTableRowWithId | UiTableRow>>,
    default: () => ([]),
  },
  /**
   * Если меняются строки таблицы - тогда удаляем из выбранных товары (которых больше нет)
   */
  needSyncSelectedRows: {
    type: Boolean,
    default: true,
  },
  /**
   * Отображать кнопку - загрузить еще
   */
  showLoadMoreButton: {
    type: Boolean,
    default: true,
  },
  /**
   * можно выбрать только один row
   */
  singleChoose: {
    type: Boolean,
    default: false,
  },
  /**
   * Отображать пагинацию
   */
  showTablePaginator: {
    type: Boolean,
    default: true,
  },
  /**
   * Текстовка на случай если нет данных
   */
  emptyText: {
    type: String,
    default: translate('ui.table.emptyText'),
  },
  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<UiTableViews>,
    validator: (val: UiTableViews) => Object.values(UiTableViews).includes(val),
    default: () => UiTableViews.primary,
  },
});

const { b } = useStyle('ui-table');

const refInnerDiv = ref<HTMLDivElement | null>(null);
const refScrollerDiv = ref<HTMLDivElement | null>(null);
const isVisibleShadow = ref(false);
const isOpenSettingColumnsModal = ref(false);
const route = useRoute();

const rowsWithId = computed<Array<UiTableRowWithId>>(() => {
  return cloneDeep(formRows(props.rows));
});

// настроенные колонки
const customizedColumns = ref<Array<UiTableCustomizedColumn>>(props.columns.map((column) => {
  return {
    visible: column.visible !== false,
    label: column.label,
    field: column.field,
  };
}));

const visibleColumns = computed<Array<UiTableColumn>>(() => {
  const result:Array<UiTableColumn> = [];

  customizedColumns.value
    .filter((column) => !!column.visible)
    .forEach((column) => {
      const pColumn = props.columns.find((pColumn) => pColumn.field === column.field);

      if (pColumn) {
        result.push(pColumn);
      }
    });

  return result;
});

const columnsStyle = computed(() => {
  const gridColumns = visibleColumns.value.map((column) => column.width || 'minmax(150px, 1fr)');

  // добавим чекбокс для выбора
  if (props.canSelectRow) {
    gridColumns.unshift('auto');
  }

  // добавим колонку для иконки шестеренки
  if (props.canCustomize || props.showContextMenu) {
    gridColumns.push('auto');
  }

  return {
    'grid-template-columns': gridColumns.join(' '),
    'grid-column-gap': '18px',
  };
});

const rowStyle = computed(() => ({
  display: 'grid',
  'font-size': '14px',
  'line-height': '22px',
  ...columnsStyle.value,
}));

onMounted(() => {
  window.addEventListener('resize', lazyUpdateWidth);

  if (refScrollerDiv.value) {
    refScrollerDiv.value.addEventListener('scroll', onScroll);
  }

  lazyUpdateWidth();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', lazyUpdateWidth);

  if (refScrollerDiv.value) {
    refScrollerDiv.value.removeEventListener('scroll', onScroll);
  }
});

function columnComponent(column: UiTableColumn) {
  if (column.fieldType) {
    switch (column.fieldType) {
      case UiTableFieldType.chip:
        return uiChip;
      case UiTableFieldType.checkbox:
        return formCheckbox;
      default:
        return null;
    }
  }

  return null;
}

function propsComponent(column: UiTableColumn, row: UiTableRow, index: number) {
  let value = row[column.field as string];
  let props = {};

  if (typeof column.props === 'function') {
    props = column.props(row) || {};
  } else if (typeof column.props === 'object' && column.props !== null) {
    props = column.props || {};
  }

  if (typeof column.renderField === 'function') {
    value = column.renderField(row, index);
  }

  let label = value ? translate('ui.table.active') : translate('ui.table.unActive');
  if (typeof value === 'string') {
    label = value;
  }

  if (column.fieldType) {
    switch (column.fieldType) {
      case UiTableFieldType.chip:
        return {
          label,
          color: value ? '--color-secondary-green' : '--color-secondary-gray-4',
          bgColor: value ? '--color-tertiary-green' : '--color-secondary-gray-1',
          ...props,
        };
      case UiTableFieldType.checkbox:
        return {
          value,
          ...props,
        };
      default:
        return {};
    }
  }

  return {};
}

function emitDelete(row: UiTableRow | UiTableRowWithId) {
  emit(UiTableEvents.delete, row);
}

function emitEdit(row: UiTableRow | UiTableRowWithId, isNewTab: boolean) {
  emit(UiTableEvents.edit, {
    ...row,
    isNewTab,
  });
}

function emitUpdatePageSize(size: number) {
  emit(UiTableEvents.updatePageSize, size);
}

function emitUpdateRow(row: UiTableRow) {
  emit(UiTableEvents.updateRow, row);
}

/**
 * Емитим в родителя событие о том что мы переключили страницу
 * @param page - страница которую необходимо подгрузить
 * @param loadMore - нажали кнопку загрузить еще
 */
function emitUpdatePage(page: number, loadMore = false) {
  emit(UiTableEvents.updatePage, page, loadMore);
}

function renderField(row: UiTableRow, column: UiTableColumn, index: number) {
  if (typeof column.renderField === 'function') {
    return column.renderField(row, index);
  }

  return row[column.field as string];
}

// логика работы для фиксации правой иконки троеточия
function lazyUpdateWidth() {
  requestAnimationFrame(updateWidth);
}

function updateWidth() {
  const div = refInnerDiv.value as HTMLDivElement;
  const scroller = refScrollerDiv.value as HTMLDivElement;

  if (!div || !scroller) {
    return;
  }

  div.style.minWidth = '0';
  const width = scroller.scrollWidth;

  div.style.minWidth = `${width}px`;
  onScroll();
}

function onScroll() {
  const div = refInnerDiv.value as HTMLDivElement;
  const scroller = refScrollerDiv.value as HTMLDivElement;

  if (!div || !scroller) {
    return;
  }

  const scrollLeft = scroller.scrollLeft + scroller.clientWidth;

  // 1 ширина окна и ширина таблицы не равны
  const isDifferentWidth = Math.abs(div.clientWidth - scroller.clientWidth) > 10;
  // 2 scrollLeft не в самом конце
  const isNotLastScroll = Math.abs(scroller.scrollWidth - scrollLeft) > 10;

  isVisibleShadow.value = isDifferentWidth && isNotLastScroll;
}

// логика работы с выделением строк
const localSelectedRows = ref<Array<UiTableRowWithId>>(cloneDeep<Array<UiTableRowWithId>>(formRows(props.selectedRows)));
const isSelectAllRows = ref(false);

watch(() => props.rows, () => {
  if (props.needSyncSelectedRows) {
    syncSelectedRows();
  }
});

watch(() => props.selectedRows, (selectedRows) => {
  localSelectedRows.value = cloneDeep<Array<UiTableRowWithId>>(formRows(selectedRows));
  isSelectAllRows.value = localSelectedRows.value.length === rowsWithId.value.length;
});

function formRows(rows: Array<UiTableRow | UiTableRowWithId>) {
  return rows.map((row) => ({
    ...row,
    clientTableId: row[props.rowKey] || row.clientTableId || getHash(JSON.stringify(row)),
  }));
}

function isSelectedRow(row: UiTableRowWithId): boolean {
  return Boolean(localSelectedRows.value.find((item) => item.clientTableId === row.clientTableId) || openedContextMenu[row.clientTableId]);
}

function toggleRow(checked: boolean, row: UiTableRowWithId) {
  if (props.singleChoose) {
    localSelectedRows.value = [row];
  } else {
    const oldItemIndex = localSelectedRows.value.findIndex((item) => item.clientTableId === row.clientTableId);

    if (oldItemIndex >= 0) {
      localSelectedRows.value.splice(oldItemIndex, 1);
    } else {
      localSelectedRows.value.push({ ...row });
    }

    isSelectAllRows.value = localSelectedRows.value.length === rowsWithId.value.length;
  }

  emit(UiTableEvents.updateSelectedRows, localSelectedRows.value);
}

function toggleSelectAll() {
  isSelectAllRows.value = !isSelectAllRows.value;

  if (!isSelectAllRows.value) {
    localSelectedRows.value = [];
  } else {
    localSelectedRows.value = [...rowsWithId.value];
  }

  emit(UiTableEvents.updateSelectedRows, localSelectedRows.value);
}

function syncSelectedRows() {
  const newSelectedRows: Array<UiTableRowWithId> = [];

  localSelectedRows.value.forEach((row) => {
    const hasElement = rowsWithId.value.find((item) => item.clientTableId === row.clientTableId);

    if (hasElement) {
      newSelectedRows.push(row);
    }
  });

  localSelectedRows.value = [...newSelectedRows];

  isSelectAllRows.value = localSelectedRows.value.length === rowsWithId.value.length;

  emit(UiTableEvents.updateSelectedRows, localSelectedRows.value);
}

const openedContextMenu = reactive<{[key: UiTableRowWithId['clientTableId']]: boolean}>({});
function onShowContextMenu(row: UiTableRowWithId) {
  emit(UiTableEvents.showContextMenu, row);

  openedContextMenu[row.clientTableId] = true;
}

function onHideContextMenu(row: UiTableRowWithId) {
  delete openedContextMenu[row.clientTableId];
}

function onCustomContextMenu(id: string, row: UiTableRowWithId) {
  emit(UiTableEvents.customContextMenuEvent, {
    contextMenuEventId: id,
    ...row,
  });
}

function updateCustomizedColumns(columns: Array<UiTableCustomizedColumn>) {
  customizedColumns.value = [...columns];

  const localStorageColumns = JSON.parse(localStorage.getItem('customizedColumns') as string) ?? {};
  localStorageColumns[route.path] = columns;

  localStorage.setItem('customizedColumns', JSON.stringify(localStorageColumns));
  // @todo тут надо решить куда это сохранять дальше - в localStorage либо на сервер
  // и так же нужно через props получать сохраненный список
}

function findIndexByClientTableId(clientTableId: string) {
  return rowsWithId.value.findIndex((row) => row.clientTableId === clientTableId);
}

function onEdit(row: UiTableRowWithId, inNewTab: boolean = false) {
  emitEdit(row, inNewTab);
}

function onSortClicked(sortKey: string) {
  let sortData: UiTableSort | UiTableSortEmpty = {};

  // уже включено по убыванию - поэтому выключим эту сортировку
  if (props.sort?.key === sortKey && props.sort?.direction === UiTableSortDirection.desc) {
    sortData = {};
  // тут включаем по убывание
  } else if (props.sort?.key === sortKey) {
    sortData = {
      key: sortKey,
      direction: UiTableSortDirection.desc,
    };
  // тут по возрастанию
  } else {
    sortData = {
      key: sortKey,
      direction: UiTableSortDirection.asc,
    };
  }

  emit(UiTableEvents.updateSort, sortData);
}

function getIconName(sortKey: string) {
  let icon = 'switch-vertical';

  if (props.sort?.key === sortKey && props.sort?.direction === UiTableSortDirection.asc) {
    icon = 'arrow-narrow-up';
  }

  if (props.sort?.key === sortKey && props.sort?.direction === UiTableSortDirection.desc) {
    icon = 'arrow-narrow-down';
  }

  return icon;
}

onBeforeMount(() => {
  const localStorageColumns = JSON.parse(localStorage.getItem('customizedColumns') as string) ?? {};

  if (localStorageColumns[route.path]) {
    customizedColumns.value = localStorageColumns[route.path];
  }
});

defineExpose({ findIndexByClientTableId });
</script>

<style scoped lang="scss">
$block: "ui-table";
$head-height: 50px;
$padding-x: 20px;
$padding-y: 12px;
$border-radius: 12px;

.#{$block} {

  &__grid-scroller {
    overflow-x: auto;
    overflow-y: hidden;
    border-radius: $border-radius;
  }

  &__inner {
    position: relative;
  }

  &__head {
    border-bottom: 1px solid color(gray-30);
    display: grid;
    align-items: center;
    height: $head-height;
    grid-column-gap: 8px;
    border-radius: $border-radius $border-radius 0 0;
  }

  &__head-item {
    display: flex;
    flex-direction: row;

    &--align {
      &--right {
        text-align: right;
        display: flex;
        justify-content: flex-end;
      }

      &--center {
        text-align: center;
        display: flex;
        justify-content: center;
      }
    }
  }

  &__body-item {
    &--align {
      &--right {
        text-align: right;
        display: flex;
        justify-content: flex-end;
      }

      &--center {
        text-align: center;
        display: flex;
        justify-content: center;
      }
    }
  }

  &__sort-icon {
    margin-right: 4px;
    color: color(secondary-gray-4);
    transition: color 0.25s;
    cursor: pointer;
    user-select: none;

    @include hover {
      cursor: pointer;
      color: color(primary-black);
    }

    &--blue {
      color: color(primary-blue);

      @include hover {
        color: color(tertiary-hover);
      }
    }
  }

  &__settings-icon {
    color: color(secondary-gray-4);
    transition: color 0.25s;
    cursor: pointer;

    @include hover {
      color: color(primary-black);
    }
  }

  &__body {
    background-color: color('white');
    border-radius: 0 0 $border-radius $border-radius;
  }

  &__body-row {
    transition: box-shadow 0.25s;

    & > :deep(div) {
      padding-top: $padding-y;
      padding-bottom: $padding-y;
      display: flex;
      align-items: center;
      word-break: break-word;
    }

    &--selected {
      box-shadow: inset 0 0 0 1px color('primary-blue');
    }

    &:last-child {
      border-radius: 0 0 $border-radius $border-radius;

      .#{$block} {
        &__fixed-right {
          border-radius: 0 0 $border-radius 0;
        }
      }
    }

    &--disabled {
      opacity: 0.7;
    }
  }

  &__body-row + &__body-row {
    border-top: 1px solid color(gray-30);
  }

  &__container {
    display: block;
    flex: 1; /*хак если сверху прокинуть display: flex; - можно будет прижать пагинацию к низу страницы*/
  }

  &__fixed-right {
    position: sticky;
    width: 32px;
    right: 0;
    background-color: color('white');
    padding-right: 0 !important;
    transition: box-shadow 0.25s;
    display: flex;
    align-items: center;
    justify-content: center;

    &:before {
      content: '';
      display: block;
      position: absolute;
      top: 1px;
      bottom: 1px;
      left: 0;
      width: 1px;
      background-color: color('white');
      transition: background-color 0.25s;
    }

    &--shadow {
      box-shadow: -4px 0 10px color('black', 0.05);

      &:before {
        background-color: transparent;
      }
    }

    &--setting {
      height: $head-height;
      background-color: color(secondary-gray-1);

      &:before {
        display: none;
      }
    }

    &--selected {
      box-shadow: inset 0 0 0 1px color('primary-blue');
    }
  }

  &--view {
    &--primary,
    &--tertiary {
      .#{$block} {
        &__grid-scroller {
          box-shadow: 0 0 16px 0 color('black', 0.07);
        }

        &__head {
          @include fontSemi14;
          line-height: 18px;
          background-color: color(secondary-gray-1);

          & > div:first-child {
            padding-left: $padding-x;
          }

          & > div:last-child {
            padding-right: $padding-x;
          }
        }

        &__body-row {
          & > :deep(div:first-child) {
            padding-left: $padding-x;
          }

          & > :deep(div:last-child) {
            padding-right: $padding-x;
          }
        }

        &__empty {
          padding: 20px 24px;
        }
      }
    }

    &--secondary {
      .#{$block} {
        &__head {
          @include font16;
          color: color(secondary-gray-4);
        }

        &__body-row {
          & > :deep(div) {
            @include font16;
          }
        }

        &__empty {
          padding: 20px 0;
        }
      }
    }

    &--tertiary {
      .#{$block} {
        &__grid-scroller {
          position: relative;
          border-radius: 0;
          box-shadow: none;
        }

        &__head {
          border-radius: 0;
        }

        &__body-row {
          border-radius: 0;
          border-bottom: 1px solid color(gray-30);
        }
      }
    }
  }
}
</style>
