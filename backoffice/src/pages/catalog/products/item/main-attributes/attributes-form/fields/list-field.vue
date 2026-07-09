<template>
  <div>
    <formSelect
      :label="attribute?.name"
      :rules="rules[attribute?.id as string] || []"
      :tooltip-text="attribute?.hint"
      v-model:value="localValue"
      :options="options"
      :is-multiple="isMultiple"
      :disabled="disabled"
      :error-message="errorMessages[attribute?.id as string] || ''"
      @blur="mainAttributesStore.validationTouch(attribute?.id as string);"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { formSelect } from '@/components/form/select';
import { FieldProps, formAttrValue } from './model.ts';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import {
  GetAttributeById200Response, ListAttributeDto, ListAttributeValueDto,
} from '@/api/model/product.ts';

const props = defineProps(FieldProps);

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);

const options = computed(() => {
  return ((props.attribute as ListAttributeDto).listValues || []).map((value) => ({
    label: value,
    value,
  }));
});

const isMultiple = computed(() => {
  return Boolean((props.attribute as ListAttributeDto).multiSelect);
});

const localValue = computed({
  get() {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as ListAttributeValueDto;

    if (isMultiple.value) {
      return Array.isArray(attr.value) ? attr.value : [];
    }

    return (Array.isArray(attr.value) ? attr.value.join(' ') : attr.value) || '';
  },
  set(value: string | Array<string>) {
    const val = Array.isArray(value) ? value : [value];
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, val);
    mainAttributesStore.setValue(attrValue);
  },
});
</script>

<style scoped lang="scss">

</style>
