<template>
  <catalogTemplatePageItem
    :is-create-page="!isEdit"
    :is-disabled-save-button="!isValidForm"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <blockCoverLoader :visible="isLoading" />

    <div :class="b('island')">
      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            disabled
            :placeholder="$t('page.keywords-item.willGenerated')"
            label="ID"
            :class="b('item')"
          />

          <formInput
            v-model:value="form.keyword"
            :rules="rules.keyword"
            :error-message="errorMessages['keyword']"
            @blur="validationTouch('keyword')"
            :label="$t('page.keywords.keyword')"
            :class="b('item')"
          />
        </div>

        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.enabled"
            :label="$t('page.keywords-item.activity')"
            :class="b('item')"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.keywords-item.products') }}

        <uiTooltip
          :class="b('tooltip')"
          :text="$t('page.product-collections-item.productTooltip')"
          width=""
          max-width="320px"
        />
      </div>

      <addProductsForm
        v-model:values="form.productRootIds"
        :view="AddProductsFormViews.secondary"
        table-with-delete
        without-label
      />
    </div>

    <cancelFormModal
      v-if="isCancelModalVisible"
      v-model:visible="isCancelModalVisible"
      :title="$t('page.keywords-item.quitWithoutSave')"
      :subtitle="$t('page.keywords-item.quitWarning')"
      @cancel="goBack"
      @continue="isCancelModalVisible = false"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { useStatusToastStore } from '@/features/base/status-toast';
import api from '@/api';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { KeywordDto } from '@/api/generated/product';
import { AddProductsFormViews } from '@/pages/shared/add-products-form/model.ts';
import { uiTooltip } from '@/components/ui/tooltip';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { formSwitcher } from '@/components/form/switcher';

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const form = ref<KeywordDto>({
  id: undefined,
  keyword: '',
  enabled: true,
  productRootIds: [],
});

const rules = {
  keyword: ['required'],
};

const isLoading = ref(false);
const isCancelModalVisible = ref(false);
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

onMounted(async () => {
  try {
    isLoading.value = true;

    const { id } = route.params;

    if (id !== CREATE_MODE) {
      const { data } = await api.product.keywords.getById(id as string);

      form.value = data;
    }
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }

  setEditedData(form.value);
});

function cancelClicked() {
  setEditedData(form.value);

  if (isEdited.value) {
    isCancelModalVisible.value = true;
  } else {
    goBack();
  }
}

function goBack() {
  router.back();
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.keywords-item.keywordCreated');
  let errorToastText = translate('page.keywords-item.keywordCreatedError');

  try {
    const { id } = route.params;
    isLoading.value = true;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.keywords-item.keywordUpdated');
      errorToastText = translate('page.keywords-item.keywordUpdatedError');

      await api.product.keywords.update2(id as string, form.value);
    } else {
      await api.product.keywords.create2(form.value);
    }

    toastStore.addToast({ title: successToastText });

    router.back();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

const { b } = useStyle('keyword-item-page');
</script>

<style scoped lang="scss">
$block: keyword-item-page;

.#{$block} {
  &__island {
    padding: 20px 24px;
    background-color: color('white');
    border-radius: 12px;
    margin-bottom: 20px;
  }

  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__item {
    margin-bottom: 24px;
  }

  &__title {
    @include fontBold20;
    line-height: 28px;
    margin-bottom: 20px;
  }
}

:deep(.template-item-page__content) {
  background: none;
  padding: 0;
  box-shadow: none;
}
</style>
