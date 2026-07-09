<template>
  <catalogTemplatePageItem
    :is-create-page="!isEdit"
    :is-disabled-save-button="!isValidForm"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <blockCoverLoader :visible="isLoading" />

    <formInput
      v-model:value="form.id"
      :class="b('input')"
      tooltip-text="1"
      disabled
      :label="$t('page.links-between-products.id')"
    />

    <formSelect
      v-model:value="form.linkTypeId"
      tooltip-text="1"
      :label="$t('page.links-between-products.linkName')"
      :is-loading="isLoadingLinkTypes"
      :options="linkTypeOptions"
      :class="b('input')"
      :rules="rules['linkTypeId']"
      :error-message="errorMessages['linkTypeId']"
      @blur="validationTouch('linkTypeId')"
    />

    <formSelect
      v-model:value="form.productId"
      :label="$t('page.links-between-products.product')"
      tooltip-text="2"
      :async-options-composable="useProductOptions"
      :class="b('input')"
      :rules="rules['linkTypeId']"
      :exclude-values="form.linkedProductId ? [form.linkedProductId] : []"
      :error-message="errorMessages['productId']"
      @blur="validationTouch('productId')"
    />

    <formSelect
      v-model:value="form.linkedProductId"
      :label="$t('page.links-between-products.linkedProductId')"
      tooltip-text="3"
      :async-options-composable="useProductOptions"
      :class="b('input')"
      :rules="rules['linkTypeId']"
      :exclude-values="form.productId ? [form.productId] : []"
      :error-message="errorMessages['linkedProductId']"
      @blur="validationTouch('linkedProductId')"
    />

    <formInput
      v-model:value="form.sortIndex"
      :label="$t('page.links-between-products.sortIndex')"
      :placeholder="$t('ui.input.placeholder2')"
      tooltip-text="1"
      :class="b('input')"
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
import { formSelect } from '@/components/form/select';
import { useStyle } from '@/utils/style.ts';
import { useLinkTypeOptions } from '@/composables/sync-data-options/useLinkTypeOptions.ts';
import { useProductOptions } from '@/composables/async-data-options/useProductOptions.ts';
import { initVuelidate } from '@/utils/validations';
import { useStatusToastStore } from '@/features/base/status-toast';
import api from '@/api';
import { LinkDto } from '@/api/generated/link';
import { blockCoverLoader } from '@/components/blocks/cover-loader';

const { b } = useStyle('release-form-item');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const { isLoadingLinkTypes, linkTypeOptions, fetchLinkTypeOptions } = useLinkTypeOptions();

const form = ref<LinkDto>({
  id: '',
  linkTypeId: '',
  productId: '',
  linkedProductId: '',
  sortIndex: 0,
});

const rules = {
  linkTypeId: ['required'],
  productId: ['required'],
  linkedProductId: ['required'],
};
const isLoading = ref(false);
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

onMounted(async () => {
  fetchLinkTypeOptions();

  try {
    isLoading.value = true;

    const { id } = route.params;

    if (id !== CREATE_MODE) {
      const { data } = await api.link.link.findById(id as string);

      form.value = data;
    }
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});

function cancelClicked() {
  router.back();
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.links-between-products.toastCreated');
  let errorToastText = translate('page.links-between-products.toastErrorCreated');

  try {
    const { id } = route.params;
    isLoading.value = true;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.links-between-products.toastUpdated');
      errorToastText = translate('page.links-between-products.toastErrorUpdated');

      await api.link.link.update(id as string, form.value);
    } else {
      await api.link.link.createLink(form.value);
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
</script>

<style scoped lang="scss">
.release-form-item {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }
}
</style>
