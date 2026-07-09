<template>
  <div :class="b()">
    <div :class="b('column')">
      <formInput
        v-model:value="form.name"
        :class="b('item')"
        :label="$t('page.catalog-products-add.productName')"
        :placeholder="$t('page.catalog-products-add.productNamePlaceholder')"
        tooltip-text="1"
        :rules="rules.name"
        :error-message="errorMessages['name']"
        :disabled="productStore.isFormDisabled"
        @update:value="startTransliterate"
        @blur="basicDataStore.validationTouch('name')"
      />

      <formInput
        v-model:value="form.url"
        :label="$t('page.catalog-products-add.urlCode')"
        tooltip-text="1"
        :class="b('item')"
        :error-message="errorMessages['url']"
        :disabled="productStore.isFormDisabled"
        @blur="basicDataStore.validationTouch('url'); stopTransliterate()"
      />

      <formLabel
        :label="$t('page.catalog-products-add.urlCode')"
        :class="b('label')"
      />

      <multi-add
        :button-text="$t('page.catalog-products-add.addUrlCode')"
        v-model:values="form.localeDependentProperties"
        :class="b('item')"
        column-count="two"
        without-sort
        @click-add="onClickAddUrl"
      >
        <template #default="{ index }">
          <div :class="b('urls')">
            <formSelect
              :value="{
                baseStoreId: form.localeDependentProperties[index].baseStoreId.toLowerCase(),
                countryId: form.localeDependentProperties[index].countryId.toLowerCase(),
              }"
              :options="localeOptions"
              :placeholder="$t('page.catalog-products-add.locale')"
              :is-loading="isLoadingLocale"
              @select="($event) => onSelectLocale($event, index)"
            />

            <formInput
              v-model:value="form.localeDependentProperties[index].name"
              :placeholder="$t('page.catalog-products-add.productName')"
              @update:value="productStore.dataChanged"
            />

            <formInput
              v-model:value="form.localeDependentProperties[index].url"
              :placeholder="$t('page.catalog-products-add.urlCode')"
              @update:value="productStore.dataChanged"
            />
          </div>
        </template>
      </multi-add>

      <addCategoriesForm
        v-model:values="form.categories"
        :disabled="productStore.isFormDisabled"
        @update:values="onChangeCategories"
        :class="b('item')"
      />

      <formEditor
        :label="$t('page.catalog-products-add.description')"
        tooltip-text="1"
        :class="b('item')"
        :disabled="productStore.isFormDisabled"
        v-model:value="form.pageInfo"
      />
    </div>

    <div :class="b('column')">
      <formInput
        :label="$t('page.catalog-products-add.id')"
        tooltip-text="1"
        :class="b('item')"
        :placeholder="$t('page.catalog-products-add.generated')"
        v-model:value="form.id"
        disabled
      />

      <formInput
        v-model:value="form.abstractProductId"
        :label="$t('page.catalog-products-add.idAbstract')"
        tooltip-text="Значение будет подставляться автоматически, если товар привязан в справочнике «Абстрактный продукт» "
        :class="b('item')"
        disabled
      />

      <formLabel
        label="Внешние коды"
        tooltip-text="1"
        :class="b('label')"
      />

      <multi-add
        :button-text="$t('page.catalog-products-add.addCode')"
        v-model:values="form.externalCodes"
        :class="b('item')"
        column-count="three"
        without-sort
        :disabled="productStore.isFormDisabled"
        @click-add="onClickAddSource"
      >
        <template #default="{ index }">
          <formSelect
            :placeholder="$t('page.catalog-products-add.source')"
            :disabled="productStore.isFormDisabled"
            v-model:value="form.externalCodes[index].extId"
            :options="externalSystemOptions"
            :is-loading="isLoadingExternalSystem"
            @update:value="productStore.dataChanged"
          />
          <formInput
            :placeholder="$t('page.catalog-products-add.placeholderCode')"
            :disabled="productStore.isFormDisabled"
            v-model:value="form.externalCodes[index].value"
            @update:value="productStore.dataChanged"
          />
        </template>
      </multi-add>

      <formLabel
        :label="$t('page.catalog-products-add.barcode')"
        tooltip-text="1"
        :class="b('label')"
      />

      <multi-add
        :button-text="$t('page.catalog-products-add.addBarcode')"
        v-model:values="form.barcodes"
        :class="b('item')"
        without-sort
        :disabled="productStore.isFormDisabled"
        @click-add="onClickAddBarcode"
      >
        <template #default="{ index }">
          <formInput
            :placeholder="$t('page.catalog-products-add.placeholderBarcode')"
            tooltip-text="1"
            :disabled="productStore.isFormDisabled"
            :type="FormInputTypes.number"
            v-model:value="form.barcodes[index].name"
            @update:value="productStore.dataChanged"
          />
        </template>
      </multi-add>

      <div :class="b('row-block')">
        <formInput
          :label="$t('page.catalog-products-add.rating')"
          tooltip-text="1"
          :class="b('item')"
          :type="FormInputTypes.number"
          mask="#######"
          maxlength="7"
          :disabled="productStore.isFormDisabled"
          v-model:value="form.rating"
        />

        <formSelect
          label="Ручной рейтинг"
          tooltip-text="1"
          :class="b('item')"
          v-model:value="form.ratingSetManually"
          :options="ratingOptions"
        />
      </div>

      <formLabel
        :label="$t('page.catalog-products-add.activity')"
        tooltip-text="1"
        :class="b('label')"
      />

      <div :class="b('row-block')">
        <formDatepicker
          :placeholder="$t('page.catalog-products-add.activeFrom')"
          :disabled="productStore.isFormDisabled"
          v-model:value="form.activeFrom"
        />
        <formDatepicker
          :placeholder="$t('page.catalog-products-add.activeTo')"
          :disabled="productStore.isFormDisabled"
          v-model:value="form.activeTo"
        />
      </div>

      <formSelect
        :label="$t('page.catalog-products-add.label')"
        tooltip-text="1"
        :class="b('item')"
        :disabled="productStore.isFormDisabled"
        v-model:value="form.labels"
        :is-multiple="true"
        :options="labelOptions"
        :is-loading="isLoadingLabels"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { formEditor } from '@/components/form/editor';
import { formDatepicker } from '@/components/form/datepicker';
import { formLabel } from '@/components/form/label';
import { multiAdd } from '@/pages/catalog/shared/multi-add';
import { useBasicDataStore } from '../store/basicData';
import { addCategoriesForm } from '@/pages/shared/add-categories-form';
import { id } from '@/helpers/index';
import { useProductItemStore } from '@/pages/catalog/products/item/store';
import { CategoryDto } from '@/api/generated/product';
import { FormInputTypes } from '@/components/form/input/model.ts';
import { useLabelOptions } from '@/composables/sync-data-options/useLabelOptions.ts';
import { useTransliterate } from '@/composables/use-transliterate';
import { CREATE_MODE } from '@/router/model.ts';
import { useExternalSystemOptions } from '@/composables/sync-data-options/useExternalSystemOptions.ts';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { composableParams } from '@/pages/content/model';
import { FormSelectOption } from '@/components/form/select/model';
import { LocaleDto } from '@/api/generated/auth';

const route = useRoute();
const { b } = useStyle('basic-data');

const basicDataStore = useBasicDataStore();
const productStore = useProductItemStore();
const { form, rules, errorMessages } = storeToRefs(basicDataStore);

const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();
const { isLoadingExternalSystem, externalSystemOptions, fetchExternalSystemOptions } = useExternalSystemOptions();

const { stopTransliterate, startTransliterate } = useTransliterate(form, 'name', ['url']);
const { isLoadingLabels, labelOptions, fetchLabelOptions } = useLabelOptions();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const ratingOptions = computed(() => {
  return [
    { label: 'Да', value: true },
    { label: 'Нет', value: false },
  ];
});

onMounted(() => {
  fetchLocaleOptions(composableParams);
  fetchLabelOptions();
  fetchExternalSystemOptions();

  if (isEdit.value) {
    stopTransliterate();
  }
});

function onClickAddSource() {
  form.value.externalCodes.push({
    id: id(),
    name: '',
    value: '',
  });
}

function onClickAddUrl() {
  form.value.localeDependentProperties.push({
    baseStoreId: '',
    countryId: '',
    url: '',
  });
}

function onClickAddBarcode() {
  form.value.barcodes.push({
    id: id(),
    name: '',
  });
}

function onChangeCategories() {
  const ids = (form.value.categories || []).map((cat: CategoryDto) => cat.id);
  productStore.loadCategoryAttributes(ids);
}

function onSelectLocale(option: FormSelectOption, index: number) {
  form.value.localeDependentProperties[index].baseStoreId = (option.value as LocaleDto)?.baseStoreId;
  form.value.localeDependentProperties[index].countryId = (option.value as LocaleDto)?.countryId;

  productStore.dataChanged();
}
</script>

<style scoped lang="scss">
.basic-data {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr 1fr;

  &__column {
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
    background-color: color('white');
  }

  &__item {
    margin-bottom: 24px;
  }

  &__label {
    margin-bottom: 4px;
  }

  &__row-block {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 24px;
    margin-bottom: 24px;
  }

  &__urls {
    display: grid;
    gap: 8px;
  }
}
</style>
