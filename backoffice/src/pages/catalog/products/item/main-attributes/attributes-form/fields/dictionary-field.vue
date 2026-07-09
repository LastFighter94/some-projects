<template>
  <div>
    <formSelect
      :label="attribute?.name"
      :rules="rules[attribute?.id as string] || []"
      :tooltip-text="attribute?.hint"
      v-model:value="localValue"
      :options="options"
      :is-loading="isLoading"
      :disabled="disabled"
      :error-message="errorMessages[attribute?.id as string] || ''"
      @blur="mainAttributesStore.validationTouch(attribute?.id as string);"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';
import { FieldProps, formAttrValue } from './model.ts';
import { formSelect } from '@/components/form/select';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import {
  DictionaryAttributeDto,
  DictionaryAttributeValueDto,
  GetAttributeById200Response,
} from '@/api/model/product.ts';
import { FormSelectOption } from '@/components/form/select/model.ts';

const props = defineProps(FieldProps);

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);
const isLoading = ref(true);
const options = ref<Array<FormSelectOption>>([]);

const localValue = computed({
  get() {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as DictionaryAttributeValueDto;
    return attr.code || '';
  },
  set(value: string) {
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, value);
    mainAttributesStore.setValue(attrValue);
  },
});

onMounted(async () => {
  const { dictionaryName, usedFields = [] } = (props.attribute as DictionaryAttributeDto);

  if (dictionaryName && usedFields.length) {
    isLoading.value = true;
    options.value = await mainAttributesStore.fetchDictionaryOptions(dictionaryName, usedFields);
    isLoading.value = false;
  }
});
</script>
