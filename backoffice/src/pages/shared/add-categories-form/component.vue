<template>
  <div :class="b()">
    <div
      v-if="view === AddCategoriesFormViews.secondary || (!values.length && view === AddCategoriesFormViews.primary)"
      :class="b('row')"
    >
      <formLabel
        v-if="!withoutLabel"
        label="Категория"
        :tooltip-text="withoutTooltip ? '' : '1'"
      />

      <formButton
        :view="FormButtonViews.secondary"
        :class="b('button', {
          'with-label': !withoutLabel,
        })"
        :disabled="disabled"
        @click="isVisible = true"
        :block="addButtonFullWidth"
      >
        {{ addButtonText }}
      </formButton>
    </div>

    <formInput
      v-else-if="view === AddCategoriesFormViews.primary"
      label="Категория"
      :value="selectedCategories"
      :can-clear="false"
      :class="b('selected-categories')"
      :tooltip-text="withoutTooltip ? '' : '1'"
      readonly
      :disabled="disabled"
    >
      <template #inner>
        <uiIcon
          v-if="!disabled"
          :class="b('edit-icon')"
          name="pencil"
          :size="24"
          @click="isVisible = true"
        />
      </template>
    </formInput>

    <addCategoriesModalForm
      v-if="isVisible"
      v-model:visible="isVisible"
      :values="values"
      :single-choose="singleChoose"
      :title="modalTitle"
      @update:values="onUpdateValues"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, PropType, computed } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { formInput } from '@/components/form/input';
import { addCategoriesModalForm } from './categories-modal';
import { AddCategoriesFormEvents, AddCategoriesFormViews } from './model';
import { TreeItem } from './categories-modal/model';
import { uiIcon } from '@/components/ui/icon';

const { b } = useStyle('add-categories-form');

const isVisible = ref(false);

const emit = defineEmits(Object.values(AddCategoriesFormEvents));

const props = defineProps({
  /**
     * v-model:values
     */
  values: {
    type: Array as PropType<Array<TreeItem>>,
    default: () => [],
  },

  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * можно выбрать только одну категорию
   */
  singleChoose: {
    type: Boolean,
    default: false,
  },
  /**
   * можно выбрать только одну категорию
   */
  addButtonFullWidth: {
    type: Boolean,
    default: false,
  },

  /**
   * Без лейбла
   */
  withoutLabel: {
    type: Boolean,
    default: false,
  },
  /**
   * Без тултипа с подсказской
   */
  withoutTooltip: {
    type: Boolean,
    default: false,
  },
  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<AddCategoriesFormViews>,
    validator: (val: AddCategoriesFormViews) => Object.values(AddCategoriesFormViews).includes(val),
    default: AddCategoriesFormViews.primary,
  },

  addButtonText: {
    type: String,
    default: 'Добавить',
  },

  modalTitle: {
    type: String,
    default: undefined,
  },
});

const selectedCategories = computed(() => {
  return props.values.map((item) => `${item.locale?.baseStoreId} - ${item.name}`).join(', ');
});

function onUpdateValues(values: TreeItem[]) {
  emit(AddCategoriesFormEvents.updateValues, values);
}
</script>

<style scoped lang="scss">
.add-categories-form {
  &__row {
    display: flex;
  }

  &__button {
    &--with-label {
      margin-left: 16px;
    }
  }

  &__edit-icon {
    color: color(primary-blue);
    position: absolute;
    top: 50%;
    right: 12px;
    transform: translateY(-50%);
    transition: color 0.25s;

    @include hover {
      cursor: pointer;
      color: color(primary-black);
    }
  }

  &__selected-categories {
    & :deep(.form-input__input) {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      padding-right: 46px;
    }
  }
}
</style>
