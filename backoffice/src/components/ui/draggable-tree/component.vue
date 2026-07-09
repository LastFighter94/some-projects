<template>
  <div>
    <Draggable
      :model-value="items"
      virtualization
      :indent="35"
      @after-drop="onAfterDrop"
      :style="blockStyle"
    >
      <template #default="{ node, stat }">
        <div :class="b('node-item', { align })" @dblclick="onDoubleClick(node)">
          <uiIcon
            v-if="hasChildren(node)"
            name="chevron-down"
            :size="20"
            :class="b('chevron-icon', { up: stat.open })"
            @click.stop="stat.open = !stat.open"
          />
          <slot v-if="$slots['before-folder']" name="before-folder" :item="node" :level="stat.level" />
          <uiIcon
            :name="stat.open ? 'folder-open' : 'folder'"
            :size="20"
            :class="b('folder-big-icon', { gray: node.activity === false })"
          />
          <slot name="content" :item="node" :level="stat.level" />
        </div>
      </template>
    </Draggable>
  </div>
</template>

<script setup lang="ts" generic="T extends UiDraggableTreeItem<T>">
import { computed, PropType } from 'vue';
import { Draggable, dragContext } from '@he-tree/vue';
import {
  UiDraggableTreeAlign,
  UiDraggableTreeEvents,
  UiDraggableTreeItem,
} from '@/components/ui/draggable-tree/model.ts';
import '@he-tree/vue/style/default.css';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';

const emit = defineEmits(Object.values(UiDraggableTreeEvents));

const props = defineProps({
  /**
     * Массив строк в виде плоского списка
     */
  items: {
    type: Array as PropType<Array<T>>,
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
   * Варианты позиционирования
   */
  align: {
    type: String as PropType<UiDraggableTreeAlign>,
    validator: (val: UiDraggableTreeAlign) => Object.values(UiDraggableTreeAlign).includes(val),
    default: UiDraggableTreeAlign.top,
  },
});

const { b } = useStyle('ui-draggable-tree');

const blockStyle = computed(() => {
  // const gap = 10;
  const rowTopGap = 0;
  const rowLeftGap = 0;

  return {
    '--tree-gap': '0px',
    '--row-top-gap': `${rowTopGap}px`,
    '--row-left-gap': `${rowLeftGap}px`,
    '--min-item-height': props.minItemHeight || '10px',
  };
});

function hasChildren(node: T): boolean {
  return Boolean(node?.children?.length);
}

function onDoubleClick(item: T) {
  emit(UiDraggableTreeEvents.doubleClick, item);
}

function onAfterDrop() {
  const node = dragContext.startInfo.dragNode.data;
  const parentNode = dragContext.targetInfo.parent?.data;
  const sortIndex = dragContext.targetInfo.indexBeforeDrop;

  emit(UiDraggableTreeEvents.updateSort, {
    node,
    parentNode,
    sortIndex,
  });
}
</script>

<style scoped lang="scss">
.ui-draggable-tree {
  display: block;

  &__node-item {
    display: flex;
    flex-direction: row;
    grid-column-gap: 8px;
    padding-left: 20px;
    padding-right: 20px;
    min-height: calc(var(--min-item-height) - var(--row-top-gap) * 2);

    &--align--center {
      align-items: center;
    }

    @include hover {
      box-shadow: inset 0 0 0 1px color(primary-blue);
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

<style lang="scss">
.drag-placeholder-wrapper .drag-placeholder {
  background-color: color(secondary-gray-1) !important;
  border-color: color(secondary-gray-2) !important;
  min-height: calc(var(--min-item-height) - var(--row-top-gap) * 2);
}
</style>
