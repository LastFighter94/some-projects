<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    @save="touchForm"
    @cancel="cancelClicked"
  >
    <div
      :class="b()"
    >
      <div :class="b('column')">
        <formInput
          v-model:value="form.id"
          :class="b('item')"
          tooltip-text="1"
          disabled
          :label="$t('page.main-product-attributes-item.id')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :error-message="errorMessages['id']"
          :rules="rules.id"
          @blur="validationTouch('id')"
        />
        <formInput
          v-model:value="form.code"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.main-product-attributes-item.code')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
        />
        <formInput
          v-model:value="form.name"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.main-product-attributes-item.name')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :error-message="errorMessages['name']"
          :rules="rules.name"
          @blur="validationTouch('name')"
        />

        <formTextarea
          :class="b('item')"
          :label="$t('page.main-product-attributes-item.tooltipTextPim')"
          :placeholder="$t('page.main-product-attributes-item.enterDescription')"
          v-model:value="form.hint"
        />

        <formInput
          v-model:value="form.weight"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.main-product-attributes-item.weight')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :error-message="errorMessages['weight']"
          @blur="validationTouch('weight')"
        />
      </div>

      <div :class="b('column')">
        <formSelect
          v-model:value="form.type"
          :class="b('item')"
          tooltip-text="1"
          :options="typeOptions"
          :label="$t('page.main-product-attributes-item.type')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :error-message="errorMessages['type']"
          @blur="validationTouch('type')"
        />

        <type-forms
          :type="form.type"
          :value="form"
          :class="b('item')"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.required')"
          v-model:value="form.mandatory"
          :class="b('item')"
          tooltip-text="1"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.filter')"
          v-model:value="form.useAsFilter"
          :class="b('item')"
          tooltip-text="1"
        />

        <formInput
          v-if="form.useAsFilter"
          v-model:value="form.filterName"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.main-product-attributes-item.filterName')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :error-message="errorMessages['filterName']"
          @blur="validationTouch('filterName')"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.quickFilter')"
          v-model:value="form.useAsQuickFilter"
          :class="b('item')"
          tooltip-text="1"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.union')"
          v-model:value="form.useForProductUnion"
          :class="b('item')"
          tooltip-text="1"
        />
      </div>
    </div>
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { formSelect } from '@/components/form/select';
import { formCheckbox } from '@/components/form/checkbox';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { typeForms } from '@/pages/catalog/shared/type-forms';
import { typeOptions } from '@/pages/catalog/shared/type-forms/model';
import { GetAttributeById200Response } from '@/api/model/product.ts';

const { b } = useStyle('main-product-attributes');

const route = useRoute();
const router = useRouter();

const form = reactive<GetAttributeById200Response>({
  id: undefined,
  name: '',
  code: '',
  type: undefined,
  hint: '',
  weight: undefined,
  mandatory: false,
  useAsFilter: false,
  useAsQuickFilter: false,
  useForProductUnion: false,
  filterName: '',
  maxNumberSymbols: undefined,
});

const rules = {
  name: ['required'],
  id: ['required'],
};

// @ts-ignore
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

function cancelClicked() {
  router.back();
}
</script>

<style scoped lang="scss">
.main-product-attributes {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr 1fr;

  &__item {
    margin-bottom: 24px;
  }
}
</style>
