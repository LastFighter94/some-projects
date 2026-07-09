<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    without-background
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          v-model:value="form.id"
          :class="b('item')"
          tooltip-text="1"
          :placeholder="$t('page.top-category-product-item.generated')"
          :label="$t('page.top-category-product-item.id')"
          disabled
        />

        <addCategoriesForm
          v-if="!categoryTree?.length"
          v-model:values="categoryTree"
          :view="AddCategoriesFormViews.secondary"
          single-choose
          without-tooltip
          :class="b('item')"
          @update:values="onUpdateCategory"
        />

        <div v-else :class="b('category')">
          <div :class="b('category-label')">Категория</div>

          <div :class="b('category-name')">{{ categoryTree[0].name }}</div>

          <uiIcon
            name="delete"
            :class="b('delete')"
            @click="onDeleteCategory"
          />
        </div>

        <formSelect
          v-model:value="form.locale"
          :label="$t('page.top-category-product-item.locale')"
          :error-message="errorMessages['locale']"
          :class="b('item')"
          tooltip-text="1"
          disabled
          placeholder="Будет выбрано автоматически"
          :rules="rules.locale"
          :options="localeOptions"
          :is-loading="isLoadingLocale"
          @blur="validationTouch('locale')"
        />

        <div :class="b('row-block')">
          <formDatepicker
            v-model:value="form.startDate"
            :label="$t('page.top-category-product-item.period')"
            :placeholder="$t('page.top-category-product-item.from')"
          />

          <formDatepicker
            v-model:value="form.endDate"
            :placeholder="$t('page.top-category-product-item.to')"
          />
        </div>
      </div>
      <div :class="b('column')">
        <formSwitcher
          :label="$t('page.top-category-product-item.activity')"
          v-model:value="form.active"
        />
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">
        {{ $t('page.placement-tabs-item.products') }}

        <uiTooltip
          :class="b('tooltip')"
          text="1"
          width=""
          max-width="350px"
        />
      </div>

      <addProductsForm
        v-model:values="form.productIds"
        :view="AddProductsFormViews.secondary"
        product-key="rootId"
        table-with-delete
        without-label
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
import { addCategoriesForm } from '@/pages/shared/add-categories-form';
import { AddCategoriesFormViews } from '@/pages/shared/add-categories-form/model';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { AddProductsFormViews } from '@/pages/shared/add-products-form/model';
import { LocaleInfo } from '@/api/generated/cms';
import { TreeItem } from '@/pages/shared/add-categories-form/categories-modal/model';
import { uiIcon } from '@/components/ui/icon';
import { uiTooltip } from '@/components/ui/tooltip';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { mapByKeys } from '@/helpers/object';

const { b } = useStyle('top-category-product-item');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const categoryTree = ref<TreeItem[] | undefined>(undefined);

const form = ref<{
  id: undefined;
  category: string;
  startDate: string;
  endDate: string;
  locale: undefined | LocaleInfo;
  active: boolean;
  productIds: string[];
}>({
  id: undefined,
  category: '',
  startDate: '',
  endDate: '',
  locale: undefined,
  active: true,
  productIds: [],
});

const rules = {
  locale: ['required'],
};

const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isLoading = ref(false);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление категории?';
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

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.top-category-product-item.toastCreated');
  let errorToastText = translate('page.top-category-product-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.top-category-product-item.toastUpdated');
      errorToastText = translate('page.top-category-product-item.toastErrorUpdated');

      await api.cms.topCategoryProduct.updateTopCategoryProduct(id as string, form.value);
    } else {
      await api.cms.topCategoryProduct.createTopCategoryProduct(form.value);
    }

    toastStore.addToast({ title: successToastText });

    cancelClicked();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

function onUpdateCategory(items: TreeItem[]) {
  form.value.category = items[0].id as string;
  form.value.locale = {
    baseStoreId: items[0].locale?.baseStoreId.toLowerCase(),
    countryId: items[0].locale?.countryId.toLowerCase(),
  };
}

function onDeleteCategory() {
  categoryTree.value = [];
  form.value.category = '';
  form.value.locale = undefined;
}

onMounted(async () => {
  const { id } = route.params;

  fetchLocaleOptions(composableParams);

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;

      const { data } = await api.cms.topCategoryProduct.getTopCategoryProductById(id as string);

      if (data.category) {
        const { data: category } = await api.category.category.findById(data.category);

        categoryTree.value = [category as TreeItem];
      }

      form.value = mapByKeys(form.value, data);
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
.top-category-product-item {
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

  &__island {
    padding: 20px 24px;
    background-color: color('white');
    border-radius: 12px;
    margin-bottom: 20px;
  }

  &__title {
    @include fontBold20;
    display: flex;
    align-items: center;
    gap: 2px;
    margin-bottom: 24px;
  }

  &__category {
    display: flex;
    gap: 16px;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  &__category-name {
    @include fontSemi14;
  }

  &__delete {
    cursor: pointer;
    color: color('primary-blue');
  }
}
</style>
