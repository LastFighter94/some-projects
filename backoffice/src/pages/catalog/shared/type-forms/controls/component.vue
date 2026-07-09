<template>
  <div
    v-if="[TypeFormsValues.string, TypeFormsValues.range, TypeFormsValues.number, TypeFormsValues.html].includes(type as TypeFormsValues)"
    :class="b('item')"
  >
    <div :class="b('label')">
      {{ $t('page.main-product-attributes-item.maxLength') }}
    </div>
    <div :class="b('control')">
      <formInput
        v-model:value="(localData as StringAttributeDto).maxNumberSymbols"
        @update:value="emitUpdateData"
        data-selenium-id="maxNumberSymbols"
        mask="#####"
      />
    </div>
  </div>

  <div
    v-if="type === TypeFormsValues.boolean"
    :class="b('item')"
  >
    <div :class="b('label')">
      {{ $t('page.main-product-attributes-item.defaultValue') }}
    </div>
    <div :class="b('control')">
      <formSelect
        v-model:value="(localData as BooleanAttributeDto).defaultValue as boolean"
        @update:value="emitUpdateData"
        data-selenium-id="boolean-default-value"
        :options="booleanOptions"
      />
    </div>
  </div>

  <template
    v-if="type === TypeFormsValues.list"
  >
    <multi-add
      v-model:values="listValues"
      column-count="one"
      :class="b('multi')"
      :button-text="$t('page.main-product-attributes-item.addValue')"
      data-selenium-id="listValues"
      @click-add="addListValue"
      @update:values="emitListValues"
    >
      <template #default="{ index }">
        <formInput
          tooltip-text="1"
          :data-selenium-id="`list-value-${index}`"
          :value="listValues[index].value"
          @blur="listValues[index].value = $event; emitListValues()"
        />
      </template>
    </multi-add>

    <div
      :class="b('item', { 'full-row': true })"
    >
      <formCheckbox
        v-model:value="(localData as ListAttributeDto).multiSelect as boolean"
        :label="$t('page.main-product-attributes-item.isMultiSelect')"
        data-selenium-id="isMultiSelect"
        @update:value="emitUpdateData"
      />
    </div>
  </template>

  <template
    v-if="type === TypeFormsValues.dictionary"
  >
    <div
      :class="b('item', {
        mb16: true,
      })"
    >
      <div :class="b('label')">
        {{ $t('page.main-product-attributes-item.chooseMap') }}
      </div>
      <div :class="b('control')">
        <formSelect
          v-model:value="(localData as DictionaryAttributeDto).dictionaryName as DictionaryAttributeDto['dictionaryName']"
          @update:value="(localData as DictionaryAttributeDto).usedFields = []; emitUpdateData();"
          data-selenium-id="dictionaryName"
          :options="dictionaryOptions"
        />
      </div>
    </div>

    <div
      :class="b('item', {
        mb16: true,
      })"
    >
      <div :class="b('label')">
        {{ $t('page.main-product-attributes-item.useFields') }}
      </div>
      <div :class="b('control')">
        <formSelect
          v-model:value="(localData as DictionaryAttributeDto).usedFields as DictionaryAttributeDto['usedFields']"
          @update:value="emitUpdateData"
          :options="dictionaryFieldsOptions"
          data-selenium-id="usedFields"
          :is-multiple="true"
        />
      </div>
    </div>
  </template>
</template>

<script setup lang="ts" generic="T extends Record<string, any>">
import { computed, PropType, reactive, ref, watch } from 'vue';
import cloneDeep from 'lodash/cloneDeep';
import { multiAdd } from '@/pages/catalog/shared/multi-add';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';
import { TypeFormsValues } from '../model';
import { ControlEvents } from './model';
import { formSelect } from '@/components/form/select';
import {
  BooleanAttributeDto, DictionaryAttributeDto,
  GetAttributeById200Response,
  ListAttributeDto,
  StringAttributeDto,
} from '@/api/model/product.ts';
import { formCheckbox } from '@/components/form/checkbox';
import { DictionaryInfo } from '@/api/generated/product';

const emit = defineEmits(Object.values(ControlEvents));

const props = defineProps({
  type: {
    type: String,
    default: undefined,
  },
  /**
   * Данные
   */
  data: {
    type: Object as PropType<GetAttributeById200Response>,
    required: true,
  },
  /**
   * Массив данных справочников
   */
  dictionaryItems: {
    type: Array as PropType<Array<DictionaryInfo>>,
    default: () => [],
  },
});

const { b } = useStyle('controls');

const booleanOptions = [
  { label: 'Да', value: true },
  { label: 'Нет', value: false },
  { label: 'Нет значения', value: null },
];

const localData = reactive(cloneDeep(props.data));

const listValues = ref(initListValues());

watch(props.data, (newData) => {
  Object.assign(localData, cloneDeep(newData));

  if ((props.data as ListAttributeDto).listValues && (props.data as ListAttributeDto).listValues?.length) {
    listValues.value = initListValues();
  }
});

const dictionaryOptions = computed(() => {
  return props.dictionaryItems.map((item) => ({
    label: item.name as string,
    value: item.name as string,
  }));
});

const dictionaryFieldsOptions = computed(() => {
  const dict = props.dictionaryItems.find((item) => item.name === (props.data as DictionaryAttributeDto).dictionaryName);

  if (dict) {
    return (dict.fields || []).map((field) => ({
      label: field,
      value: field,
    }));
  }

  return [];
});

function initListValues() {
  const values = [...((props.data as ListAttributeDto).listValues || [])];

  if (!values.length) {
    values.push('');
  }

  return formListValues(values);
}

function addListValue() {
  listValues.value.push({ value: '' });
  emitListValues();
}

function formListValues(list: Array<string>) {
  return list.map((value) => ({ value }));
}

function emitListValues() {
  emit(ControlEvents.updateData, {
    ...localData,
    listValues: listValues.value.map((item) => item.value),
  });
}

function emitUpdateData() {
  emit(ControlEvents.updateData, localData);
}
</script>

<style lang="scss" scoped>
.controls {
  &__item {
    padding: 12px 16px;
    background-color: rgba(238, 247, 255, 80%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-radius: 8px;

    &--mb16 {
      margin-bottom: 16px;
    }

    &--full-row {
      grid-template-columns: 1fr;
    }
  }

  &__label {
    color: color('primary-blue');
    display: flex;
    align-items: center;
  }

  &__multi {
    margin-bottom: 16px;
  }
}
</style>
