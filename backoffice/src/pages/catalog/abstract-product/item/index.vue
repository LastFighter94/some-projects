<template>
  <blockCoverLoader :visible="isLoading" />

  <catalogTemplatePageItem
    without-buttons
    without-background
    without-back-button
  >
    <div :class="b('header')">
      <div :class="b('back')" @click="onClickCancel">
        <uiIcon name="chevron-left" />

        {{ $t('ui.table.back') }}
      </div>

      <div :class="b('actions')">
        <div
          v-if="isEdit"
          :class="b('status-wrapper')"
        >
          <statusSelect
            :value="abstractProductItemStore.form.status"
            :options="options"
            :class="b('status')"
            @update:value="onUpdateStatus"
          />
        </div>

        <formButton
          :view="FormButtonViews.secondary"
          :class="b('cancel')"
          @click="onClickCancel"
        >
          {{ $t('ui.table.cancel') }}
        </formButton>

        <formButton
          :disabled="!abstractProductItemStore.isFormValid"
          :can-click-on-disabled="true"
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
      :key="activeTab"
      :is="pages[activeTab]"
    />

    <modalConfirm
      v-if="isShowSelectStatusModal && newStatusValue"
      v-model:visible="isShowSelectStatusModal"
      :title="$t('page.abstract-product-item.statusChangeTitle')"
      :description="ProductStatuses[newStatusValue].descriptionConfirm"
      :action-button-name="$t('page.abstract-product-item.save')"
      @confirm="onChangeStatus"
      @update:visible="onUpdateVisible"
    />

    <modalConfirm
      v-if="isShowSaveProductModal"
      v-model:visible="isShowSaveProductModal"
      :title="$t('page.abstract-product-item.saveProductTitle')"
      :description="saveModalText"
      :action-button-name="$t('page.abstract-product-item.link')"
      @confirm="onConfirmSaveProduct"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, reactive, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { statusSelect } from '@/pages/catalog/shared/status-select';
import { useStyle } from '@/utils/style.ts';
import { useStatusToastStore } from '@/features/base/status-toast';
import api from '@/api';
import { ChangeStatusRequestStatusEnum } from '@/api/generated/product';
import { uiTabs } from '@/components/ui/tabs';
import { TabItem } from '@/components/ui/tabs/model';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { useAbstractProductItemStore } from '@/pages/catalog/abstract-product/item/store';
import { FormSelectOption, ProductStatuses } from '@/pages/catalog/shared/status-select/model';
import { Parametrs } from './parametrs';
import { History } from './history';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { getProductStatuses } from './model';
import { modalConfirm } from '@/components/modal/confirm';
import { uiIcon } from '@/components/ui/icon';

const { b } = useStyle('abstract-product');

const toastStore = useStatusToastStore();
const abstractProductItemStore = useAbstractProductItemStore();

const route = useRoute();
const router = useRouter();

const tabs = reactive<TabItem[]>([
  {
    label: 'Параметры',
    value: 'Parametrs',
  },
  {
    label: 'История изменений',
    value: 'History',
  },
]);

const isLoading = ref(false);
const activeTab = ref(tabs[0].value);
const isStatusUpdateLoading = ref(false);
const isShowSelectStatusModal = ref(false);
const isShowSaveProductModal = ref(false);
const saveModalText = ref('');
const newStatusValue = ref<ChangeStatusRequestStatusEnum>();

type Pages = {
  [k: string]: any
}

const pages: Pages = {
  History,
  Parametrs,
};

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const options = computed<FormSelectOption[]>(() => {
  return getProductStatuses(abstractProductItemStore.form.status);
});

function onClickCancel() {
  router.back();
}

async function onClickSave() {
  const { productIds } = abstractProductItemStore.form;
  const currentAbstractProductId = route.params.id;

  if (productIds.length) {
    const { data: products } = await api.product.product.getByIds(productIds);

    const filteredProducts = products.filter((item) => item.abstractProductId !== currentAbstractProductId && item.abstractProductId !== null && item.abstractProductId !== undefined);

    if (filteredProducts.length) {
      const productNames = filteredProducts.map((item) => item.name).join(', ');

      saveModalText.value = `${productNames} ${translate('page.abstract-product-item.saveProductDescription')}`;

      isShowSaveProductModal.value = true;
    } else if (newStatusValue.value) {
      isShowSelectStatusModal.value = true;
    } else {
      onSave(true);
    }
  }
}

async function onSave(forceBack = true) {
  if (!abstractProductItemStore.touchForm()) {
    return false;
  }

  if (!abstractProductItemStore.isFormValid) {
    return false;
  }

  let successToastText = translate('page.abstract-product-item.toastCreated');
  let errorToastText = translate('page.abstract-product-item.toastErrorCreated');
  let product;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.abstract-product-item.toastUpdated');
      errorToastText = translate('page.abstract-product-item.toastErrorUpdated');

      product = await abstractProductItemStore.saveProduct(id as string);
    } else {
      product = await abstractProductItemStore.saveProduct();
    }

    if (forceBack) {
      onClickCancel();
    }

    toastStore.addToast({ title: successToastText });
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  }

  return product;
}

async function onChangeStatus() {
  const successToastText = translate('page.abstract-product-item.toastStatusUpdated');
  const errorToastText = translate('page.abstract-product-item.toastStatusErrorUpdated');

  try {
    isStatusUpdateLoading.value = true;

    const product = await onSave(false);

    if ((product && product.status !== newStatusValue.value) || (!product)) {
      await api.product.abstractProduct.changeStatus1(route.params.id as string, {
        status: newStatusValue.value ?? ChangeStatusRequestStatusEnum.New,
      });
    }

    abstractProductItemStore.form.status = newStatusValue.value;

    isShowSelectStatusModal.value = false;

    toastStore.addToast({ title: successToastText });
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isStatusUpdateLoading.value = false;
  }
}

async function onUpdateStatus(value: ChangeStatusRequestStatusEnum) {
  newStatusValue.value = value;

  await onClickSave();
}

function onConfirmSaveProduct() {
  if (newStatusValue.value) {
    isShowSaveProductModal.value = false;
    isShowSelectStatusModal.value = true;
  } else {
    onSave(true);

    isShowSaveProductModal.value = false;
  }
}

function onUpdateVisible(isVisible: boolean) {
  if (!isVisible) {
    newStatusValue.value = undefined;
  }
}

onMounted(async () => {
  try {
    isLoading.value = true;

    const { id } = route.params;

    if (id !== CREATE_MODE) {
      await abstractProductItemStore.loadProduct(id as string);
    }

    abstractProductItemStore.onMounted();
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});

onBeforeUnmount(() => {
  abstractProductItemStore.$reset();
});
</script>

<style scoped lang="scss">
.abstract-product {
  &__cancel, &__status-wrapper {
    margin-right: 12px;
  }

  &__status {
    width: 187px;
  }

  &__status-wrapper {
    padding: 8px;
    background-color: color('white');
    border-radius: 8px;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center
  }

  &__back {
    @include fontSemi16;

    color: color('primary-black');
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }
}
</style>
