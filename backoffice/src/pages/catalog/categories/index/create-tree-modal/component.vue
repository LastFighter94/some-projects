<template>
  <modalDialog
    max-width="640px"
    :title="$t('page.catalog-categories-add.newTree')"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formInput
        :label="$t('page.catalog-categories-add.name')"
        v-model:value="form.name"
        :error-message="errorMessages['name']"
        :rules="rules.name"
        @blur="validationTouch('name')"
      />

      <formInput
        :label="$t('page.catalog-categories-add.url')"
        v-model:value="form.url"
        :error-message="errorMessages['url']"
        :rules="rules.url"
        @blur="validationTouch('url')"
      />

      <formSelect
        :label="$t('page.catalog-categories-add.locale')"
        v-model:value="form.locale"
        :error-message="errorMessages['locale']"
        :rules="rules.locale"
        :async-options-composable="useLocaleOptions"
        @blur="validationTouch('locale')"
        @select="onSelectLocale"
      />

      <!--      <formCheckbox-->
      <!--        v-model:value="form.clone"-->
      <!--        :label="$t('page.catalog-categories-add.copyTree')"-->
      <!--      />-->

      <formSelect
        v-if="form.clone"
        :label="$t('page.catalog-categories-add.tree')"
        v-model:value="form.treeId"
      />
    </div>

    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="localVisible = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          :disabled="!isValidForm"
          can-click-on-disabled
          :gaps="FormButtonGaps.medium"
          @click="saveItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { modalDialog } from '@/components/modal/dialog';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { CategoryCreateTreeModal } from '@/pages/catalog/categories/index/create-tree-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { initVuelidate } from '@/utils/validations';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { formSelect } from '@/components/form/select';
// import { formCheckbox } from '@/components/form/checkbox';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions.ts';
import { FormSelectOption, FormSelectOptionType } from '@/components/form/select/model.ts';
import { LocaleResponseDto } from '@/api/generated/locale';
import api from '@/api';
import { CategoryCreateRootRequest } from '@/api/generated/category';
import { useStatusToastStore } from '@/features/base/status-toast';
import { translate } from '@/utils/i18n.ts';

const emit = defineEmits(Object.values(CategoryCreateTreeModal));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('category-create-tree-modal');

const toastStore = useStatusToastStore();
const localVisible = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

const form = reactive({
  name: '',
  url: '',
  locale: '',
  countryId: '',
  baseStoreId: '',
  clone: false,
  treeId: '',
});

const rules = {
  name: ['required'],
  url: ['required', 'urlPath'],
  locale: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

function emitVisibleDialog(value: boolean) {
  emit(CategoryCreateTreeModal.updateVisible, value);
}

function onSelectLocale(option: FormSelectOptionType) {
  if (!option) {
    form.countryId = '';
    form.baseStoreId = '';
    return;
  }

  const data = (option as FormSelectOption).data as LocaleResponseDto;
  if (data) {
    form.countryId = data.countryId;
    form.baseStoreId = data.baseStoreId;
  }
}

async function saveItem() {
  if (!isValidForm.value) {
    touchForm();
    return;
  }

  try {
    loaderStatus.value = BlockLoaderStatuses.loading;

    const data: CategoryCreateRootRequest = {
      name: form.name,
      url: form.name,
      locale: {
        baseStoreId: form.baseStoreId,
        countryId: form.countryId,
      },
    };

    await api.category.category.createRoot(data);

    loaderStatus.value = BlockLoaderStatuses.success;

    emit(CategoryCreateTreeModal.created);

    toastStore.addToast({ title: translate('page.catalog-categories.toastCreated') });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    toastStore.addToast({ title: translate('page.catalog-categories.toastErrorCreated'), isError: true });
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}
</script>

<style scoped lang="scss">
.category-create-tree-modal {
  display: block;

  &__form {
    display: flex;
    flex-direction: column;
    grid-row-gap: 24px;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }
}
</style>
