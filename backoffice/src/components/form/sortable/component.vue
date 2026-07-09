<template>
  <div :class="b()">
    <draggable
      :list="rowsWithId"
      tag="div"
      v-bind="dragOptions"
      @start="drag = true"
      @end="drag = false"
      @change="onChange"
      :handle="handle"
      item-key="clientDraggableId"
      :group="groupId"
    >
      <template #item="{ element }">
        <div :class="b('row', { hoverable: canDagOnAllRow })">
          <div
            :style="`--grid-template: ${element?.params?.gridTemplate || gridTemplate};`"
            :class="b('row-data')">
            <slot
              name="body"
              :row="element"
            />

            <uiIcon
              v-if="!element?.params?.hideSort"
              name="menu-alt-4"
              :size="20"
              :class="b('handle-icon', { drag })"
            />
          </div>
        </div>
      </template>
    </draggable>
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, any>">
import draggable from 'vuedraggable';
import omit from 'lodash/omit';
import { computed, PropType, ref } from 'vue';
import { uiIcon } from '@/components/ui/icon';
import { useStyle } from '@/utils/style.ts';
import { getHash, id } from '@/helpers';
import { UiSortableEvents, UiSortableRowWithId } from '@/components/form/sortable/model.ts';

const emit = defineEmits(Object.values(UiSortableEvents));

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: Array as PropType<Array<T>>,
    default: () => [],
  },
  /**
   * шаблон грида
   */
  gridTemplate: {
    type: String,
    default: '1fr 44px',
  },
  /**
   * Группа нужна чтоб из 1й группы товаров не перекидывать элементы
   */
  groupId: {
    type: String,
    default: `group-id-${id()}`,
  },
  /**
   * Включить возможность таскать за всю строку (не только за иконку)
   */
  canDagOnAllRow: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('ui-sortable');

const dragOptions = {
  animation: 200,
  group: `unique-group-name-${Math.random()}`,
  disabled: false,
  ghostClass: b('row-draggable'),
};

const rowsWithId = computed<Array<UiSortableRowWithId<T>>>(() => formRows(props.value));

const handle = computed(() => {
  return props.canDagOnAllRow ? false : `.${b('handle-icon')}`;
});

const drag = ref(false);

function onChange() {
  const newData: Array<T> = rowsWithId.value.reduce((acc, item) => {
    const p = omit<UiSortableRowWithId<T>>({ ...item }, ['clientDraggableId', 'currentIndex']) as unknown as T;
    acc.push(p);

    return acc;
  }, [] as Array<T>);

  emit(UiSortableEvents.updateValue, newData);
}

function formRows(rows: Array<T>): Array<UiSortableRowWithId<T>> {
  return [...rows].map((row, currentIndex) => ({
    ...row,
    clientDraggableId: getHash(JSON.stringify(row)),
    currentIndex,
  }));
}
</script>

<style scoped lang="scss">
$block: 'ui-sortable';

.#{$block} {
  &__row {
    background: white;
    padding: 8px 0;

    &--hoverable {
      @include hover {
        cursor: pointer;
        opacity: 0.8;
      }
    }
  }

  &__row-draggable {
    background: color(secondary-gray-2, 0.3);

    .#{$block} {
      &__row-data {
        opacity: 0;
      }
    }
  }

  &__row-data {
    display: grid;
    grid-column-gap: 8px;
    align-items: center;
    grid-template-columns: var(--grid-template);
  }

  &__handle-icon {
    padding: 6px 12px;
    user-select: none;

    @include hover {
      cursor: pointer;
      color: color('primary-blue');
    }

    &--drag {
      pointer-events: none;
    }
  }
}
</style>
