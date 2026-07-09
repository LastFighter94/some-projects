<template>
  <div :class="b()">
    <div :class="b('search-block')">
      <formInput
        ref="refInput"
        :class="b('search-input')"
        icon="search"
        :placeholder="$t('page.i13n-regions.searchByName')"
        v-model:value="filterText"
      />
    </div>

    <div :class="b('select-all')">
      <formCheckbox
        :value="isSelectAll"
        @update:value="toggleSelectAll"
      >
        <div :class="b('checkbox-label')">
          {{ $t('ui.select.selectAll') }}
        </div>
      </formCheckbox>
    </div>

    <div
      v-if="filteredOptions.length === 0 && filterText"
      :class="b('empty-list')"
    >
      {{ $t('ui.select.emptyList') }}
    </div>

    <formCheckbox
      v-for="option in filteredOptions"
      :key="option.value as string"
      :class="b('check-item')"
      :value="isSelectedOption(option)"
      @update:value="select(option)"
    >
      <div :class="b('checkbox-label')">
        {{ option.label }}
      </div>
    </formCheckbox>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { FormSelectOption, SelectValue } from '@/components/form/select/model.ts';
import { formCheckbox } from '@/components/form/checkbox';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { CheckboxOptionsForm } from './model.ts';

const emit = defineEmits(Object.values(CheckboxOptionsForm));

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: Array as PropType<Array<SelectValue>>,
    default: () => [],
  },
  /**
   * Массив опций
   */
  options: {
    type: Array as PropType<Array<FormSelectOption>>,
    default: () => [],
  },
});

const { b } = useStyle('checkbox-options-form');

const filterText = ref('');

const isSelectAll = ref(false);

const localValue = ref<Array<SelectValue>>(props.value);

const refInput = ref<InstanceType<typeof formInput> | null>(null);

const filteredOptions = computed(() => {
  if (!filterText.value) {
    return props.options;
  }

  const search = filterText.value.toLowerCase();

  return props.options.filter((option) => {
    const label = String(option.label).toLowerCase();
    return label.includes(search);
  });
});

function isSelectedOption(option: FormSelectOption) {
  return localValue.value.includes(option.value);
}

function toggleSelectAll() {
  isSelectAll.value = !isSelectAll.value;

  if (!isSelectAll.value) {
    localValue.value = [];
  } else {
    localValue.value = props.options.map((option) => option.value);
  }

  // вернем фокус обратно в поле поиска селекта
  if (refInput.value) {
    refInput.value.focus();
  }

  emitUpdateValue();
}

function select(option: FormSelectOption) {
  const index = localValue.value.indexOf(option.value);
  localValue.value = [...localValue.value];

  if (index >= 0) {
    localValue.value.splice(index, 1);
  } else {
    localValue.value.push(option.value);
  }

  isSelectAll.value = localValue.value.length === props.options.length;

  // вернем фокус обратно в поле поиска селекта
  if (refInput.value) {
    refInput.value.focus();
  }

  emitUpdateValue();
}

function emitUpdateValue() {
  emit(CheckboxOptionsForm.updateValue, localValue.value);
}
</script>

<style scoped lang="scss">
.checkbox-options-form {
  display: block;

  &__search-block {
    background: white;
    position: sticky;
    padding: 10px 0 10px 0;
    margin-bottom: 22px;
    margin-top: 14px;
    top: -24px;
    z-index: 2;
  }

  &__search-input {
    box-shadow: 0 0 16px 0 color('black', 0.07);
  }

  &__checkbox-label {
    @include font16;
  }

  &__check-item {
    margin-top: 8px;
  }

  &__select-all {
    padding-bottom: 8px;
    border-bottom: 2px solid color(secondary-gray-2);
  }

  &__empty-list {
    @include font16;
    padding: 10px 0;
    color: color('black', 0.5);
  }
}
</style>
