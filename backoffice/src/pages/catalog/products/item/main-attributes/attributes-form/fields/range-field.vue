<template>
  <div :class="b()">
    <formLabel
      :label="attribute?.name as string"
      :is-required="isRequired"
      :tooltip-text="attribute?.hint"
    />

    <div :class="b('row-block')">
      <formInput
        placeholder="От"
        :class="b('item')"
        :maxlength="(attribute as RangeAttributeDto)?.maxNumberSymbols || false"
        :has-error="Boolean(errorMessages[attribute?.id as string])"
        :disabled="disabled"
        v-model:value="localValueFrom"
        @blur="mainAttributesStore.validationTouch(attribute?.id as string);"
        @clear="mainAttributesStore.validationTouch(attribute?.id as string);"
      />
      <formInput
        placeholder="До"
        :class="b('item')"
        :maxlength="(attribute as RangeAttributeDto)?.maxNumberSymbols || false"
        :has-error="Boolean(errorMessages[attribute?.id as string])"
        v-model:value="localValueTo"
        :disabled="disabled"
        @blur="mainAttributesStore.validationTouch(attribute?.id as string);"
        @clear="mainAttributesStore.validationTouch(attribute?.id as string);"
      />
    </div>

    <formError
      v-if="errorMessages[attribute?.id as string]"
      :text="errorMessages[attribute?.id as string] || ''"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { FieldProps, formAttrValue } from './model.ts';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { formLabel } from '@/components/form/label';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { formError } from '@/components/form/error';
import {
  GetAttributeById200Response,
  RangeAttributeDto,
  RangeAttributeValueDto,
} from '@/api/model/product.ts';

const props = defineProps(FieldProps);

const { b } = useStyle('range-field');

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);

const isRequired = computed((): boolean => {
  const id = props.attribute?.id || '';

  if (!Array.isArray(rules.value[id])) {
    return false;
  }

  return (rules.value[id] as Array<string>).includes('required');
});

const localValueFrom = computed({
  get(): string {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as RangeAttributeValueDto;
    return attr.from || '';
  },
  set(value: string) {
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, {
      from: value,
      to: localValueTo.value,
    });
    mainAttributesStore.setValue(attrValue);
  },
});

const localValueTo = computed({
  get(): string {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as RangeAttributeValueDto;
    return attr.to || '';
  },
  set(value: string) {
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, {
      to: value,
      from: localValueFrom.value,
    });
    mainAttributesStore.setValue(attrValue);
  },
});
</script>

<style scoped lang="scss">
.range-field {
  &__row-block {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 24px;
    margin-top: 4px;
  }
}
</style>
