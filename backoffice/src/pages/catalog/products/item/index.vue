<template>
  <catalogTemplatePageItem
    :breadcrumbs="breadcrumbs"
    :name="isEdit ? basicDataStore.form.name : ''"
    without-buttons
    without-background
    without-back-button
    :is-create-page="!isEdit"
  >
    <div :class="b('back')" @click="onClickCancel">
      <uiIcon name="chevron-left" :size="15" />

      {{ $t('ui.table.back') }}
    </div>

    <div :class="b()">
      <blockCoverLoader :visible="isLoading" />
      <div :class="b('header')">
        <div :class="b('tags')">
          <statusSelect
            v-if="isEdit"
            :value="basicDataStore.form.status"
            :options="options"
            :class="b('status')"
            @update:value="onUpdateStatus"
          />

          <div :class="b('current-status')">
            {{ productItemStore.isPublished ? 'Опубликовано' : 'Не опубликовано' }}
          </div>

          <div :class="b('fullness')">
            <span>Заполнено:&nbsp;</span>
            <span :class="b('percent')">{{ productItemStore.percent }}</span>
          </div>

          <div :class="b('comment')">
            <uiIcon
              name="comment"
              :size="24"
            />

            <span :class="b('comment-text')">Комментарий</span>
          </div>
        </div>
        <div :class="b('actions')">
          <formButton
            :view="FormButtonViews.secondary"
            :class="b('cancel')"
            @click="onClickCancel"
          >
            {{ $t('ui.table.cancel') }}
          </formButton>

          <formButton
            :disabled="!productItemStore.isFormValid"
            can-click-on-disabled
            @click="onClickSave"
          >
            {{ isEdit ? $t('ui.table.save') : $t('ui.table.add') }}
          </formButton>
        </div>
      </div>

      <uiTabs
        :tabs="tabs"
        v-model:value="activeTab"
        :class="b('tabs')"
      />

      <component
        v-if="activeTab"
        :is="pages[activeTab]"
        :key="`product-cmt-${activeTab}`"
      />

      <modalConfirm
        v-if="isShowSelectStatusModal"
        v-model:visible="isShowSelectStatusModal"
        :title="$t('page.catalog-products-add.statusChangeTitle')"
        :description="ProductStatuses[newStatusValue].descriptionConfirm"
        :action-button-name="$t('page.catalog-products-add.save')"
        @confirm="onChangeStatus(newStatusValue)"
      />
    </div>
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { ChangeStatusRequestStatusEnum, ProductDto } from '@/api/generated/product';
import { useStyle } from '@/utils/style.ts';
import { uiTabs } from '@/components/ui/tabs';
import { TabItem } from '@/components/ui/tabs/model';
import { BreadcrumbItem } from '@/components/ui/breadcrumbs/model';
import { CREATE_MODE, RouterNames } from '@/router/model.ts';
import { BasicData } from './basic-data';
import { Multimedia } from './multimedia';
import { Recommended } from './recommended';
import { History } from './history';
import { useProductItemStore } from './store';
import { useBasicDataStore } from './store/basicData';
import { translate } from '@/utils/i18n.ts';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { statusSelect } from '@/pages/catalog/shared/status-select';
import { uiIcon } from '@/components/ui/icon';
import { FormSelectOption, ProductStatuses } from '@/pages/catalog/shared/status-select/model';
import { useStatusToastStore } from '@/features/base/status-toast';
import { MainAttributes } from '@/pages/catalog/products/item/main-attributes';
import { getProductStatuses, ProductPages } from '@/pages/catalog/products/item/model.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { modalConfirm } from '@/components/modal/confirm';

import api from '@/api';

const { b } = useStyle('page-catalog-products-add');

const route = useRoute();
const router = useRouter();

const productItemStore = useProductItemStore();
const basicDataStore = useBasicDataStore();
const toastStore = useStatusToastStore();

const isStatusUpdateLoading = ref(false);
const isLoading = ref(false);
const isShowSelectStatusModal = ref(false);
const newStatusValue = ref<ChangeStatusRequestStatusEnum>(ChangeStatusRequestStatusEnum.New);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const breadcrumbs = reactive<BreadcrumbItem[]>([
  {
    label: translate('page.catalog-products.products'),
    linkName: RouterNames.catalogProducts,
  },
  {
    label: isEdit.value ? translate('page.catalog-products-add.editTitle') : translate('page.catalog-products-add.createTitle'),
  },
]);

const pages: ProductPages = {
  BasicData,
  Multimedia,
  MainAttributes,
  Recommended,
  History,
};

const tabs = computed<TabItem[]>(() => {
  return [
    {
      label: 'Параметры',
      value: 'BasicData',
      textColor: productItemStore.isValidModule.basic ? '--color-secondary-red' : '',
    },
    {
      label: 'Атрибуты товара',
      value: 'MainAttributes',
      textColor: productItemStore.isValidModule.mainAttributes ? '--color-secondary-red' : '',
    },
    {
      label: 'Мультимедиа',
      value: 'Multimedia',
      textColor: productItemStore.isValidModule.multimedia ? '--color-secondary-red' : '',
    },
    {
      label: 'Рекомендованные товары',
      value: 'Recommended',
    },
    {
      label: 'История изменений',
      value: 'History',
    },
  ];
});

const options = computed<FormSelectOption[]>(() => {
  return getProductStatuses(basicDataStore.form.status);
});

const activeTab = ref(tabs.value[0].value);

onMounted(async () => {
  try {
    isLoading.value = true;

    await productItemStore.loadBaseData();

    if (route.params.id !== CREATE_MODE) {
      await productItemStore.loadProduct(route.params.id as string);
    }

    await productItemStore.onMounted();
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoading.value = false;
  }
});

onBeforeUnmount(() => {
  productItemStore.resetState();
});

function onClickCancel() {
  router.back();
}

async function onClickSave(forceBack = true): Promise<false | ProductDto | undefined> {
  let product;

  if (!productItemStore.touchForm()) {
    return false;
  }

  if (!productItemStore.isFormValid) {
    return false;
  }

  const successToastText = route.params.id !== CREATE_MODE
    ? translate('page.catalog-products-add.toastUpdated') : translate('page.catalog-products-add.toastCreated');

  const errorToastText = route.params.id !== CREATE_MODE
    ? translate('page.catalog-products-add.toastErrorUpdated') : translate('page.catalog-products-add.toastErrorCreated');

  try {
    isLoading.value = true;

    if (route.params.id !== CREATE_MODE) {
      product = await productItemStore.saveProduct(route.params.id as string);
    } else {
      product = await productItemStore.saveProduct();
    }

    if (forceBack) {
      onClickCancel();

      productItemStore.reInitIsEditedForm();
    }

    toastStore.addToast({ title: successToastText });
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }

  return product;
}

async function onChangeStatus(status: ChangeStatusRequestStatusEnum) {
  const successToastText = translate('page.catalog-products-add.toastStatusUpdated');
  const errorToastText = translate('page.catalog-products-add.toastStatusErrorUpdated');

  try {
    isStatusUpdateLoading.value = true;

    const product = await onClickSave(false);

    if ((product && product.status !== status) || (!product)) {
      await api.product.product.changeStatus(route.params.id as string, {
        status,
      });
    }

    basicDataStore.form.status = status;

    isShowSelectStatusModal.value = false;

    productItemStore.reInitIsEditedForm();

    toastStore.addToast({ title: successToastText });
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isStatusUpdateLoading.value = false;
  }
}

function onUpdateStatus(value: ChangeStatusRequestStatusEnum) {
  newStatusValue.value = value;

  isShowSelectStatusModal.value = true;
}
</script>

<style scoped lang="scss">
.page-catalog-products-add {
  &__tabs {
    margin-bottom: 22px;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  &__tags  {
    padding: 8px;
    background-color: color('white');
    display: grid;
    gap: 16px;
    grid-template-columns: auto auto auto auto;
    align-items: center;
    border-radius: 8px;
  }

  &__actions {
    display: flex;
    align-items: center;
  }

  &__cancel {
    margin-right: 12px;
  }

  &__comment {
    display: flex;
    margin-left: 8px;
  }

  &__current-status {
    color: color('secondary-gray-4')
  }

  &__status {
    width: 187px;
  }

  &__comment-text {
    margin-left: 4px;
  }

  &__ml-8 {
    margin-left: 8px;
  }

  &__percent {
    color: color('primary-blue');
  }

  &__back {
    @include font14;

    color: color('secondary-gray-4');
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    margin-bottom: 12px;
  }
}
</style>
