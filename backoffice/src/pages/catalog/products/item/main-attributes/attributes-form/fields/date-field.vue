<template>
  <div>
    <formDatepicker
      :label="attribute?.name"
      :tooltip-text="attribute?.hint"
      v-model:value="localValue"
      :rules="rules[attribute?.id as string] || []"
      :disabled="disabled"
      :error-message="errorMessages[attribute?.id as string] || ''"
      @blur="mainAttributesStore.validationTouch(attribute?.id as string);"
      @clear="mainAttributesStore.validationTouch(attribute?.id as string);"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { formDatepicker } from '@/components/form/datepicker';
import { FieldProps, formAttrValue } from './model.ts';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import {
  DateAttributeValueDto,
  GetAttributeById200Response,
} from '@/api/model/product.ts';
import { formatDate } from '@/helpers/date.ts';

const props = defineProps(FieldProps);

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);

const localValue = computed({
  get(): string {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as DateAttributeValueDto;
    return attr.value || '';
  },
  set(date: string) {
    const value = formatDate(date, 'YYYY-MM-DD');
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, value);
    mainAttributesStore.setValue(attrValue);
  },
});

</script>

<style scoped lang="scss">

</style>
