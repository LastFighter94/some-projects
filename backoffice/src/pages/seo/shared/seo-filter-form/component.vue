<template>
  <formInput
    v-model:value="form.id"
    :class="b('input')"
    tooltip-text="1"
    :label="$t('page.seo-filter-form.id')"
    disabled
  />

  <formSelect
    v-model:value="form.attributeId"
    :class="b('input')"
    :label="$t('page.seo-filter-form.attributeId')"
    :is-loading="isLoadingAttribute"
    :options="filteredAttributeOptions"
    :rules="rules.value"
    :error-message="errorMessages['attributeId']"
    @blur="validationTouch('attributeId')"
  />

  <formSelect
    v-model:value="form.seoFacet"
    :class="b('input')"
    :label="$t('page.seo-filter-form.seoFacet')"
    :rules="rules.value"
    :disabled="!form.attributeId"
    :error-message="errorMessages['seoFacet']"
    @blur="validationTouch('seoFacet')"
  />

  <formInput
    v-model:value="form.value"
    :class="b('input')"
    :label="$t('page.seo-filter-form.value')"
    :rules="rules.value"
    :disabled="!form.attributeId"
    :error-message="errorMessages['value']"
    @blur="validationTouch('value')"
  />
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { initVuelidate } from '@/utils/validations';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { useAttributeOptions } from '@/composables/sync-data-options/useAttributeOptions';
import { BaseAttributeDtoTypeEnum } from '@/api/generated/product';

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: Object,
    required: true,
  },
});

const { b } = useStyle('seo-filter-form');

const { attributeOptions, fetchAttributeOptions, isLoadingAttribute } = useAttributeOptions();

const filteredAttributeOptions = computed(() => {
  return attributeOptions.value.filter((item) => {
    return [BaseAttributeDtoTypeEnum.Boolean, BaseAttributeDtoTypeEnum.Dictionary].includes(item.data?.type);
  });
});

const form = ref({
  id: '',
  attributeId: '',
  value: '',
  seoFacet: '',
});

const rules = {
  attributeId: ['required'],
  value: ['required'],
  seoFacet: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

onMounted(() => {
  fetchAttributeOptions();

  Object.assign(form.value, props.value);
});

defineExpose({ isValidForm, touchForm });
</script>

<style scoped lang="scss">
.seo-filter-form {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }

  &__row-block {
    max-width: 640px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 8px;
    margin-bottom: 24px;
  }
}
</style>
