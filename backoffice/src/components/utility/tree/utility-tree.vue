<template>
  <div :class="b()" :style="blockStyle">
    <div
      v-for="item in treeItems"
      :key="item[keyField]"
    >
      <div :class="b('name-content', { gaps, hover: hoverEffect })" @click="emitRowClicked(item, toggle)">
        <slot
          name="content"
          :item="item as UtilityTreeItemWithChildren<T>"
          :toggle="toggle"
          :level="level"
          :has-children="Boolean(item.children && item.children.length)"
          :is-opened="isOpenedBlock[item[keyField]]"
        />
      </div>

      <div :class="b('wrapper-content', { open: isOpenedBlock[item[keyField]] })">
        <div :class="b('inner-content')">
          <template v-if="item.children && item.children.length">
            <utility-tree
              :items="item.children"
              :key-field="keyField"
              :parent-field="parentField"
              :gaps="gaps"
              :is-inner-tree="true"
              :level="level + 1"
              :hover-effect="hoverEffect"
              :min-item-height="minItemHeight"
              :opened-on-initial="openedOnInitial"
              @row-clicked="emitRowClicked"
            >
              <!-- @vue-ignore -->
              <template
                #content="{
                  item, toggle, level, hasChildren, isOpened,
                }"
              >
                <slot
                  name="content"
                  :item="item as UtilityTreeItemWithChildren<T>"
                  :toggle="toggle"
                  :level="level"
                  :has-children="hasChildren"
                  :is-opened="isOpened"
                />
              </template>
            </utility-tree>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends UtilityTreeItem">
import { computed, PropType, reactive, watch, ref, onMounted } from 'vue';
import cloneDeep from 'lodash/cloneDeep';
import {
  ToggleFn,
  UtilityTreeEvents,
  UtilityTreeGaps, UtilityTreeHoverEffects,
  UtilityTreeItem,
  UtilityTreeItemWithChildren,
  UtilityTreeMapKeys,
  UtilityTreeOpened,
} from '@/components/utility/tree/model.ts';
import { useStyle } from '@/utils/style.ts';

const emit = defineEmits(Object.values(UtilityTreeEvents));

const props = defineProps({
  /**
   * Массив строк в виде плоского списка
   */
  items: {
    type: Array as PropType<Array<T>>,
    default: () => [],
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

  // внутренняя логика
  isInnerTree: {
    type: Boolean,
    default: false,
  },

  // внутренняя логика - уровень вложенности
  level: {
    type: Number,
    default: 0,
  },
  /**
   * Минимальная высота элемента
   */
  minItemHeight: {
    type: String,
    default: '10px',
  },
  /**
   * По-умолчанию открывать все блоки
   */
  openedOnInitial: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('utility-tree');

const isOpenedBlock: UtilityTreeOpened = reactive({});

const isInitalizedOpenedBlock = ref(false);

watch(() => props.items, () => {
  // console.log('changed tree items', props.level, props.items, isOpenedBlock);

  Object.keys(isOpenedBlock).forEach((key) => {
    // если такого элемента нет - удалим информацию о том что он открыт
    // либо если нет детей (переместили) - тоже удалим информацию о том что он открыт
    const item = props.items.find((item) => item[props.keyField] === key);

    if (!item) {
      delete isOpenedBlock[key];
    } else if (!item.children || (Array.isArray(item.children) && !item.children.length)) {
      delete isOpenedBlock[key];
    }
  });

  if (treeItems.value.length) {
    formIsOpenedBlock();
  }
});

// массив элементов в виде дерева
const treeItems = computed<Array<UtilityTreeItemWithChildren<T>>>(() => {
  // чтоб циклически не обходить итемы
  if (props.isInnerTree) {
    return props.items as unknown as Array<UtilityTreeItemWithChildren<T>>;
  }

  const list = cloneDeep(props.items) as Array<UtilityTreeItem>;
  const roots: Array<UtilityTreeItemWithChildren<T>> = [];

  // initialize
  const map: UtilityTreeMapKeys = list.reduce((acc, item, index) => {
    acc[item[props.keyField]] = index;
    list[index].children = [];
    return acc;
  }, {});

  for (let i = 0; i < list.length; i += 1) {
    const node = list[i] as UtilityTreeItemWithChildren<T>;
    const parentId = node[props.parentField];

    if (parentId && map[parentId] >= 0) {
      list[map[parentId]].children.push(node);
    } else {
      roots.push(node);
    }
  }

  // исключаем элементы из дерева
  (props.excludeValues || []).forEach((val) => {
    const itemIndex = map[val];

    if (itemIndex >= 0) {
      const item = list[itemIndex];
      const parentId = item[props.parentField];
      let hasParent = true;

      // есть родитель - удалим из его чилдов
      if (parentId || hasParent) {
        const parentIndex = map[parentId];

        if (parentIndex >= 0) {
          const parent = list[parentIndex];

          if (parent) {
            const childIndexInParent = parent.children.findIndex((child: UtilityTreeItemWithChildren<T>) => child[props.keyField] === item[props.keyField]);

            if (childIndexInParent >= 0) {
              parent.children.splice(childIndexInParent, 1);
            }
          }
        } else {
          hasParent = false;
        }

      // нет родителя - удалим из root
      } else {
        hasParent = false;
      }

      if (!hasParent) {
        const rootIndexChild = roots.findIndex((child) => child[props.keyField] === item[props.keyField]);

        if (rootIndexChild >= 0) {
          roots.splice(rootIndexChild, 1);
        }
      }
    }
  });

  return roots;
});

const blockStyle = computed(() => {
  let gap = 10;
  let rowTopGap = 0;
  let rowLeftGap = 0;

  switch (props.gaps) {
    case UtilityTreeGaps.medium:
      gap = 30;
      rowTopGap = 11;
      break;
    case UtilityTreeGaps.small:
    default:
      gap = 20;
      rowTopGap = 8;
      rowLeftGap = 8;
      break;
  }

  return {
    '--tree-gap': `${gap * props.level}px`,
    '--row-top-gap': `${rowTopGap}px`,
    '--row-left-gap': `${rowLeftGap}px`,
    '--min-item-height': props.minItemHeight || '10px',
  };
});

onMounted(() => {
  if (treeItems.value.length) {
    formIsOpenedBlock();
  }
});

function toggle(item: UtilityTreeItemWithChildren<T>) {
  if (item.children && item.children.length) {
    const key = item[props.keyField] as string;

    if (isOpenedBlock[key]) {
      closeBlock(item);
    } else {
      openBlock(item);
    }
  }
}

function openBlock(item: UtilityTreeItemWithChildren<T>) {
  if (item.children && item.children.length) {
    const key = item[props.keyField] as string;

    if (!isOpenedBlock[key]) {
      isOpenedBlock[key] = true;
    }
  }
}

function closeBlock(item: UtilityTreeItemWithChildren<T>) {
  if (item.children && item.children.length) {
    const key = item[props.keyField] as string;

    if (isOpenedBlock[key]) {
      delete isOpenedBlock[key];
    }
  }
}

function emitRowClicked(item: UtilityTreeItemWithChildren<T>, toggle: ToggleFn) {
  emit(UtilityTreeEvents.rowClicked, item, toggle);
}

function formIsOpenedBlock() {
  // мы уже инициализировали
  if (isInitalizedOpenedBlock.value) {
    return;
  }

  if (props.openedOnInitial) {
    (treeItems.value || []).forEach((item) => {
      if (item.children && item.children.length) {
        openBlock(item);
      }
    });

    isInitalizedOpenedBlock.value = true;
  }
}
</script>

<style scoped lang="scss">
$padding: 8px;
$block: "utility-tree";

.#{$block} {
  display: block;

  &__wrapper-content {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s ease-out;

    &--open {
      grid-template-rows: 1fr;
    }
  }

  &__inner-content {
    overflow: hidden;

    .#{$block}__name-content {
      margin-left: var(--tree-gap);
    }
  }

  &__name-content {
    cursor: pointer;
    border-radius: 2px;
    user-select: none;
    min-height: var(--min-item-height);
    box-sizing: border-box;

    &--hover {
      &--bg {
        @include hover {
          background-color: color(secondary-gray-1);
        }
      }

      &--border {
        @include hover {
          box-shadow: inset 0 0 0 1px color(primary-blue);
        }
      }
    }

    &--gaps {
      &--small {
        padding: var(--row-top-gap) var(--row-left-gap) var(--row-top-gap) var(--row-left-gap);
      }

      &--medium {
        padding: var(--row-top-gap) var(--row-left-gap) var(--row-top-gap) var(--row-left-gap);
      }
    }
  }
}
</style>
