<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    :name="isEdit ? form.name : ''"
    @save="saveClicked"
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
          data-selenium-id="id"
          :label="$t('page.main-product-attributes-item.id')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
        />
        <formInput
          v-model:value="form.code"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.main-product-attributes-item.code')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          data-selenium-id="code"
          :error-message="errorMessages['code']"
          :rules="rules.code"
          @blur="validationTouch('code')"
        />
        <formInput
          v-model:value="form.name"
          :class="b('item')"
          tooltip-text="1"
          data-selenium-id="name"
          :label="$t('page.main-product-attributes-item.name')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :error-message="errorMessages['name']"
          :rules="rules.name"
          @blur="validationTouch('name')"
        />

        <formTextarea
          :class="b('item')"
          data-selenium-id="hint"
          :label="$t('page.main-product-attributes-item.tooltipTextPim')"
          :placeholder="$t('page.main-product-attributes-item.enterDescription')"
          v-model:value="form.hint"
        />

        <formInput
          v-model:value="form.weight"
          :class="b('item')"
          tooltip-text="1"
          :type="FormInputTypes.number"
          mask="##"
          maxlength="2"
          data-selenium-id="weight"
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
          :disabled="isEdit"
          :label="$t('page.main-product-attributes-item.type')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :rules="rules.type"
          data-selenium-id="type"
          :error-message="errorMessages['type']"
          @blur="validationTouch('type')"
        />

        <typeForms
          :type="form.type"
          :value="form"
          :class="b('item')"
          @update:value="onUpdateForm"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.required')"
          v-model:value="form.mandatory"
          data-selenium-id="mandatory"
          :class="b('item')"
          tooltip-text="1"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.filter')"
          v-model:value="form.useAsFilter"
          data-selenium-id="useAsFilter"
          :class="b('item')"
          tooltip-text="1"
        />

        <formInput
          v-if="form.useAsFilter"
          v-model:value="form.filterName"
          :class="b('item')"
          data-selenium-id="filterName"
          tooltip-text="1"
          :label="$t('page.main-product-attributes-item.filterName')"
          :placeholder="$t('page.main-product-attributes-item.textPlaceholder')"
          :rules="rules.filterName"
          :error-message="errorMessages['filterName']"
          @blur="validationTouch('filterName')"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.quickFilter')"
          v-model:value="form.useAsQuickFilter"
          data-selenium-id="useAsQuickFilter"
          :class="b('item')"
          tooltip-text="1"
        />

        <formCheckbox
          :label="$t('page.main-product-attributes-item.union')"
          v-model:value="form.useForProductUnion"
          :class="b('item')"
          data-selenium-id="useForProductUnion"
          tooltip-text="1"
        />
      </div>
    </div>
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import cloneDeep from 'lodash/cloneDeep';
import pick from 'lodash/pick';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { formSelect } from '@/components/form/select';
import { formCheckbox } from '@/components/form/checkbox';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate, Rules } from '@/utils/validations';
import { typeForms } from '@/pages/catalog/shared/type-forms';
import { typeOptions } from '@/pages/catalog/shared/type-forms/model';
import api from '@/api';
import { GetAttributeById200Response, StringAttributeDto } from '@/api/model/product.ts';
import { BaseAttributeDtoTypeEnum } from '@/api/generated/product';
import { useStatusToastStore } from '@/features/base/status-toast';
import { FormInputTypes } from '@/components/form/input/model.ts';

const { b } = useStyle('main-product-attributes');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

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
  dictionaryName: '',
  usedFields: [],
  listValues: [],
});

const rules = computed(() => {
  const data:Rules = {
    name: ['required'],
    code: ['required'],
    type: ['required'],
  };

  if (form.useAsFilter) {
    data.filterName = ['required'];
  }

  return data;
});

const isLoading = ref(false);
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

onMounted(async () => {
  if (!isEdit.value) {
    return;
  }

  try {
    isLoading.value = true;

    const { data } = await api.product.attribute.getAttributeById(route.params.id as string);

    Object.assign(form, data);
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoading.value = false;
  }
});

async function saveClicked() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.category-attributes-item.toastCreated');
  let errorToastText = translate('page.category-attributes-item.toastErrorCreated');

  try {
    isLoading.value = true;

    if (isEdit.value && form.id) {
      successToastText = translate('page.category-attributes-item.toastUpdated');
      errorToastText = translate('page.category-attributes-item.toastErrorUpdated');

      await api.product.attribute.updateAttribute(form.id, getResultData());
    } else {
      await api.product.attribute.createAttribute(getResultData());
    }

    router.back();

    toastStore.addToast({ title: successToastText });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

function cancelClicked() {
  router.back();
}

function onUpdateForm(data: GetAttributeById200Response) {
  Object.assign(form, cloneDeep(data));
}

function getResultData(): GetAttributeById200Response {
  const baseFields = ['name', 'code', 'hint', 'weight', 'type', 'mandatory', 'useAsFilter', 'filterName', 'useAsQuickFilter', 'useForProductUnion'];

  switch (form.type) {
    case BaseAttributeDtoTypeEnum.String:
    case BaseAttributeDtoTypeEnum.Range:
    case BaseAttributeDtoTypeEnum.Number:
    case BaseAttributeDtoTypeEnum.Html:
      baseFields.push('maxNumberSymbols');
      break;
    case BaseAttributeDtoTypeEnum.Dictionary:
      baseFields.push('dictionaryName', 'usedFields');
      break;
    case BaseAttributeDtoTypeEnum.Boolean:
      baseFields.push('defaultValue');
      break;
    case BaseAttributeDtoTypeEnum.List:
      baseFields.push('multiSelect', 'listValues');
      break;
    default:
      break;
  }

  if ((form as StringAttributeDto).maxNumberSymbols) {
    (form as StringAttributeDto).maxNumberSymbols = Number((form as StringAttributeDto).maxNumberSymbols);
  }

  return pick(form, baseFields);
}
</script>

<style scoped lang="scss">
.main-product-attributes {
  display: grid;
  gap: 64px;
  grid-template-columns: 1fr 1fr;

  &__item {
    margin-bottom: 24px;
  }
}
</style>
