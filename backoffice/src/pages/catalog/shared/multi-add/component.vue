<template>
  <div :class="b()">
    <formSortable
      v-if="!withoutSort"
      :value="values"
      grid-template="1fr auto auto"
      :class="b('block', { [`${columnCount}-columns`]: true })"
      @update:value="onUpdateSort"
    >
      <template #body="{ row }">
        <slot ref="slot" :index="row.currentIndex" :row="row" />

        <div :class="b('delete-button')" @click="onClickDelete(row.currentIndex)">
          <uiIcon name="delete" />
        </div>
      </template>
    </formSortable>

    <div
      v-else
      v-for="(_, i) in values"
      :key="i"
      :class="b('block', { [`${columnCount}-columns`]: true })"
    >
      <slot ref="slot" :index="i" :row="_" />

      <div :class="b('delete-button', { disabled })" @click="onClickDelete(i)">
        <uiIcon name="delete" />
      </div>
    </div>

    <div :class="b('add-button', { disabled })" :data-selenium-id="`${dataSeleniumId}-add`" @click="onClickAdd">
      <uiIcon :class="b('add-button-icon')" name="plus-circle" />

      {{ buttonText }}
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, any>">
import { PropType } from 'vue';
import cloneDeep from 'lodash/cloneDeep';
import { uiIcon } from '@/components/ui/icon';
import { useStyle } from '@/utils/style.ts';
import { MultiAddEvents } from './model';
import { formSortable } from '@/components/form/sortable';

const { b } = useStyle('multi-add');

const emit = defineEmits(Object.values(MultiAddEvents));

const props = defineProps({
  /**
   * Массив данных
   */
  values: {
    type: Array as PropType<Array<T | String>>,
    required: true,
  },
  /**
   * Текст кнопки
   */
  buttonText: {
    type: String,
    default: 'Добавить',
  },
  /**
   * Колонки one | two | tree
   */
  columnCount: {
    type: String,
    default: 'two',
  },

  withoutSort: {
    type: Boolean,
    default: false,
  },

  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
});

function onClickDelete(i: number) {
  const newValues = cloneDeep(props.values);
  newValues.splice(i, 1);
  emit(MultiAddEvents.updateValues, newValues);
}

function onClickAdd() {
  emit(MultiAddEvents.clickAdd);
}

function onUpdateSort(value: Array<T>) {
  emit(MultiAddEvents.updateValues, value);
}
</script>

<style scoped lang="scss">
.multi-add {
  display: grid;

  &__block {
    display: grid;
    grid-column-gap: 24px;
    margin-bottom: 16px;

    &--one-columns {
      grid-template-columns: 1fr;
    }

    &--two-columns {
      grid-template-columns: 1fr auto;
    }

    &--three-columns {
      grid-template-columns: 1fr 1fr auto;
    }

    &--four-columns {
      grid-template-columns: 1fr 1fr 1fr auto;
    }
  }

  &__delete-button {
    align-self: center;
    cursor: pointer;
    margin-left: 10px;

    &--disabled {
      pointer-events: none;
    }

    @include hover {
      color: color('primary-blue');
    }

    &--disabled {
      opacity: 0.5;
      pointer-events: none;
    }
  }

  &__add-button {
    margin-top: 8px;
    display: flex;
    color: color('secondary-green');
    justify-self: flex-end;
    cursor: pointer;
    align-items: center;

    &--disabled {
      pointer-events: none;
      opacity: 0.5;
    }
  }

  &__add-button-icon {
    margin-right: 14px;
  }
}
</style>
