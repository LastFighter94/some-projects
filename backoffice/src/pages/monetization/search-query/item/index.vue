<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    without-background
    @save="onSave"
    @cancel="cancelClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          v-model:value="form.id"
          :class="b('item')"
          :placeholder="$t('page.search-query-item.generated')"
          :label="$t('page.search-query-item.id')"
          disabled
        />

        <formInput
          v-model:value="form.name"
          :class="b('item')"
          :label="$t('page.search-query-item.name')"
          :rules="rules.name"
          :error-message="errorMessages['name']"
          @blur="validationTouch('name')"
        />

        <div :class="b('queries')">
          <formLabel
            :label="$t('page.search-query-item.queries')"
            :class="b('label')"
          />

          <div v-for="(item, i) in form.queries" :key="i" :class="b('query')">
            <formInput
              v-model:value="form.queries[i]"
            />

            <uiIcon
              name="delete"
              :class="b('delete')"
              @click="onDeleteQuery(i)"
            />
          </div>

          <div :class="b('add-query')" @click="onAdd">
            <uiIcon name="plus-circle" :size="16" :class="b('icon')" />

            Добавить поле
          </div>
        </div>
      </div>
      <div :class="b('column')">
        <formSwitcher
          :label="$t('page.search-query-item.activity')"
          :class="b('item')"
          v-model:value="form.isActive"
        />

        <formSelect
          v-model:value="form.locales"
          :label="$t('page.search-query-item.locale')"
          :error-message="errorMessages['locales']"
          :class="b('item')"
          is-multiple
          :rules="rules.locales"
          :options="localeOptions"
          :is-loading="isLoadingLocale"
          @blur="validationTouch('locales')"
        />

        <div :class="b('row-block')">
          <formDatepicker
            v-model:value="form.startDate"
            :label="$t('page.search-query-item.period')"
            :placeholder="$t('page.search-query-item.from')"
          />

          <formDatepicker
            v-model:value="form.endDate"
            :placeholder="$t('page.search-query-item.to')"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.search-query-item.productIds') }}</div>

      <addProductsForm
        v-model:values="productIds"
        v-model:protected="form.protectedSearch"
        :view="AddProductsFormViews.secondary"
        product-key="rootId"
        table-with-delete
        without-label
        with-protected
        @update:product-values="onUpdateProductValues"
      />
    </div>
  </catalogTemplatePageItem>

  <cancelFormModal
    v-if="isCancelModalVisible"
    v-model:visible="isCancelModalVisible"
    :title="cancelFormModalText.title"
    :subtitle="cancelFormModalText.subtitle"
    @cancel="goBack"
    @continue="isCancelModalVisible = false"
  />
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { initVuelidate } from '@/utils/validations';
import { formSwitcher } from '@/components/form/switcher';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { composableParams } from '@/pages/content/model';
import { formDatepicker } from '@/components/form/datepicker';
import { uiIcon } from '@/components/ui/icon';
import { formLabel } from '@/components/form/label';
import { ProductDto } from '@/api/generated/product';
import { Product } from '@/api/generated/cms';
import { AddProductsFormViews } from '@/pages/shared/add-products-form/model';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';

const { b } = useStyle('search-query-item');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();

const productIds = ref<string[]>([]);
const isCancelModalVisible = ref(false);

const form = ref<{
  id: undefined;
  name: string;
  queries: string[];
  products: Product[];
  startDate: string;
  endDate: string;
  isActive: boolean;
  protectedSearch: boolean;
  locales: never[];
}>({
  id: undefined,
  name: '',
  queries: ['', '', ''],
  products: [],
  startDate: '',
  endDate: '',
  isActive: true,
  protectedSearch: false,
  locales: [],
});

const rules = {
  name: ['required'],
  locales: ['required', 'requiredArray'],
  queries: ['required', 'requiredArray'],
};

const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isLoading = ref(false);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление поискового запроса?';
  let subtitle = 'Вы уверены, что хотите выйти?';

  if (isEdited.value && isEdit.value) {
    title = 'Выйти без сохранения изменений?';
    subtitle = 'Все несохраненные изменения будут удалены. Вы уверены, что хотите выйти?';
  }

  return {
    title,
    subtitle,
  };
});

function cancelClicked() {
  setEditedData(form.value);

  if (isEdited.value) {
    isCancelModalVisible.value = true;
  } else {
    router.back();
  }
}

function goBack() {
  router.back();
}

function onUpdateProductValues(values: Partial<ProductDto>[]) {
  form.value.products = values.map((item) => {
    return {
      id: item.id as string,
      name: item.name,
    };
  });
}

function onDeleteQuery(index: number) {
  form.value.queries.splice(index, 1);
}

function onAdd() {
  form.value.queries.push('');
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.search-query-item.toastCreated');
  let errorToastText = translate('page.search-query-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const data = {
      ...form.value,
    };

    data.queries = data.queries.filter((item) => item);

    if (id !== CREATE_MODE) {
      successToastText = translate('page.search-query-item.toastUpdated');
      errorToastText = translate('page.search-query-item.toastErrorUpdated');

      await api.cms.searchQuery.updateSearchQuery(id as string, data);
    } else {
      await api.cms.searchQuery.createSearchQuery(data);
    }

    toastStore.addToast({ title: successToastText });

    goBack();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => {
  const { id } = route.params;

  fetchLocaleOptions(composableParams);

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;

      const { data } = await api.cms.searchQuery.getSearchQuery(id as string);

      if (data.products?.length) {
        productIds.value = data.products.map((item) => item.id as string);
      }

      // @ts-ignore
      form.value = data;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.search-query-item {
  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
    background-color: color('white');
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 20px;
  }

  &__item {
    margin-bottom: 24px;
  }

  &__row-block {
    max-width: 640px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 8px;
    margin-bottom: 24px;
    align-items: flex-end;
  }

  &__queries {
    display: flex;
    flex-wrap: wrap;
  }

  &__query {
    display: grid;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    grid-template-columns: auto 36px;
    width: 100%;
  }

  &__add-query {
    display: flex;
    align-items: center;
    gap: 14px;
    color: color('secondary-green');
    margin-top: 14px;
    cursor: pointer;
    width: 100%;
    justify-content: flex-end;
  }

  &__label {
    width: 100%;
    margin-bottom: 4px;
  }

  &__delete {
    cursor: pointer;
    color: color('primary-blue');
  }

  &__island {
    padding: 20px 24px;
    background-color: color('white');
    border-radius: 12px;
    margin-bottom: 20px;
  }

  &__title {
    @include fontBold20;
    margin-bottom: 24px;
  }
}
</style>
