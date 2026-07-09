<template>
  <div :class="b()">
    <blockCoverLoader :visible="loading" :timeout="400" :size="60" />

    <utilityTree
      :items="items"
      :key-field="keyField"
      :parent-field="parentField"
      :hover-effect="hoverEffect"
      :gaps="gaps"
      :exclude-values="excludeValues"
      :min-item-height="minItemHeight"
      :opened-on-initial="openedOnInitial"
      @row-clicked="onRowClicked"
    >
      <template
        v-if="view === UiTreeViews.primary"
        #content="{
          item,
          level,
          isOpened,
          hasChildren,
          toggle,
        }"
      >
        <div :class="b('item', { align, selected: item[keyField] === value })">
          <uiIcon
            v-if="hasChildren"
            :name="isOpened ? 'minus' : 'plus'"
            :size="16"
            :class="b('toggle-icon')"
            @click.stop="toggle(item)"
          />
          <slot v-if="$slots['before-folder']" name="before-folder" :item="item" :level="level" />
          <uiIcon
            :name="isOpened ? 'folder-open' : 'folder'"
            :size="16"
            :class="b('folder-icon', { level })"
          />
          <div :class="b('name', { level })">
            <slot name="content" :item="item" :level="level" />
          </div>
        </div>
      </template>

      <!--secondary-->
      <template
        v-else-if="view === UiTreeViews.secondary"
        #content="{
          item,
          level,
          isOpened,
          hasChildren,
          toggle,
        }">
        <div :class="b('big-item', { align })" @dblclick="onDoubleClick(item)">
          <uiIcon
            v-if="hasChildren"
            name="chevron-down"
            :size="20"
            :class="b('chevron-icon', { up: isOpened })"
            @click.stop="toggle(item)"
          />
          <slot v-if="$slots['before-folder']" name="before-folder" :item="item" :level="level" />
          <uiIcon
            :name="isOpened ? 'folder-open' : 'folder'"
            :size="20"
            :class="b('folder-big-icon', { level, gray: item.activity === false })"
          />
          <slot name="content" :item="item" :level="level" />
        </div>
      </template>
    </utilityTree>
  </div>
</template>

<script setup lang="ts" generic="T extends UtilityTreeItem">
import { PropType } from 'vue';
import { utilityTree } from '@/components/utility/tree';
import { useStyle } from '@/utils/style.ts';
import { UiTreeAlign, UiTreeEvents, UiTreeViews } from '@/components/ui/tree/model.ts';
import { uiIcon } from '@/components/ui/icon';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { ToggleFn, UtilityTreeGaps, UtilityTreeHoverEffects, UtilityTreeItem } from '@/components/utility/tree/model.ts';

const emit = defineEmits(Object.values(UiTreeEvents));

const props = defineProps({
  /**
   * Массив строк в виде плоского списка
   */
  items: {
    type: Array as PropType<Array<T>>,
    default: () => [],
  },
  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<UiTreeViews>,
    validator: (val: UiTreeViews) => Object.values(UiTreeViews).includes(val),
    default: UiTreeViews.primary,
  },
  /**
   * Варианты позиционирования
   */
  align: {
    type: String as PropType<UiTreeAlign>,
    validator: (val: UiTreeAlign) => Object.values(UiTreeAlign).includes(val),
    default: UiTreeAlign.top,
  },
  /**
   * Варианты отступов
   */
  gaps: {
    type: String as PropType<UtilityTreeGaps>,
    validator: (val: UtilityTreeGaps) => Object.values(UtilityTreeGaps).includes(val),
    default: UtilityTreeGaps.small,
  },
  /**
   * Показать ховер эффект
   */
  hoverEffect: {
    type: String as PropType<UtilityTreeHoverEffects>,
    validator: (val: UtilityTreeHoverEffects) => Object.values(UtilityTreeHoverEffects).includes(val),
    default: UtilityTreeHoverEffects.none,
  },

  /**
   * v-model value
   */
  value: {
    type: [String, Number],
    default: '',
  },
  /**
   * Id ключ у строки
   */
  keyField: {
    type: String,
    default: 'id',
  },
  /**
   * Id ключ родителя у строки
   */
  parentField: {
    type: String,
    default: 'parentId',
  },
  /**
   * Массив значений которые нужно убрать из списка
   */
  excludeValues: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },
  /**
   * Минимальная высота элемента
   */
  minItemHeight: {
    type: String,
    default: '10px',
  },
  /**
   * Показываем лоадер
   */
  loading: {
    type: Boolean,
    default: false,
  },
  /**
   * По-умолчанию открывать все блоки
   */
  openedOnInitial: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('ui-tree');

function selectItem(item: T) {
  const val = item[props.keyField];

  if (val === props.value) {
    emit(UiTreeEvents.updateValue, '');
  } else {
    emit(UiTreeEvents.updateValue, val);
  }
}

/* eslint-disable @typescript-eslint/no-unused-vars */
function onRowClicked(item: T, toggle: ToggleFn) {
  // пока для малого дерева выделяем строку по клику
  if (props.view === UiTreeViews.primary) {
    selectItem(item);
  }

  // toggle(item);

  emit(UiTreeEvents.rowClick, item);
}

function onDoubleClick(item: T) {
  emit(UiTreeEvents.doubleClick, item);
}
</script>

<style scoped lang="scss">
$block: "ui-tree";

.#{$block} {
  display: block;
  position: relative;

  &__item {
    display: flex;
    flex-direction: row;
    align-items: center;
    grid-column-gap: 2px;

    &--selected {
      color: color(primary-blue);

      .#{$block} {
        &__folder-icon {
          color: color(primary-blue) !important;
        }

        &__name {
          font-weight: 600;
        }
      }
    }
  }

  &__toggle-icon {
    box-shadow: inset 0 0 0 1px color(secondary-gray-2);
    color: color(primary-blue);
    margin-right: 6px;

    @include hover {
      cursor: pointer;
      box-shadow: inset 0 0 0 1px color(primary-blue);
    }
  }

  &__folder-icon {
    color: color(secondary-gray-4);

    &--level--0 {
      color: color(primary-black);
    }
  }

  &__name {
    @include font16;

    &--level--0 {
      @include fontSemi16;
    }
  }

  &__big-item {
    display: flex;
    flex-direction: row;
    grid-column-gap: 8px;
    padding-left: 20px;
    padding-right: 20px;
    min-height: calc(var(--min-item-height) - var(--row-top-gap) * 2);

    &--align--center {
      align-items: center;
    }
  }

  &__folder-big-icon {
    color: color(secondary-gray-4);

    &--gray {
      color: color(secondary-gray-3);
    }
  }

  &__chevron-icon {
    transition: transform 0.25s;
    cursor: pointer;

    @include hover {
      color: color(tertiary-hover);
    }

    &--up {
      transform: rotate(180deg);
    }
  }
}
</style>
