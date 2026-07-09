<template>
  <blockCoverLoader :visible="isLoading" />

  <catalogTemplatePageItem
    :is-create-page="!isEdit"
    :is-disabled-save-button="!isValidForm"
    @save="onClickSave"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.id"
      :class="b('input')"
      tooltip-text="1"
      disabled
      :label="$t('page.names-links-between-products.id')"
    />

    <formInput
      v-model:value="form.name"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.names-links-between-products.name')"
      :error-message="errorMessages['name']"
      :rules="rules['name']"
      @blur="validationTouch('name')"
    />

    <formSelect
      v-model:value="form.directionalType"
      tooltip-text="1"
      :label="$t('page.links-between-products.linkName')"
      :searchable="false"
      :class="b('input')"
      :options="options"
      :error-message="errorMessages['directionalType']"
      :rules="rules['directionalType']"
      @blur="validationTouch('directionalType')"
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
import { FormSelectOption } from '@/components/form/select/model';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { useStatusToastStore } from '@/features/base/status-toast';
import api from '@/api';
import { LinkTypeDto, LinkFullDtoDirectionalTypeEnum } from '@/api/generated/link';
import { blockCoverLoader } from '@/components/blocks/cover-loader';

const { b } = useStyle('release-form-item');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const form = ref<LinkTypeDto>({
  id: '',
  name: '',
  directionalType: 'DIRECT',
});

const isLoading = ref(false);

const options = ref<FormSelectOption[]>([
  {
    label: 'Прямая связь',
    value: LinkFullDtoDirectionalTypeEnum.Direct,
  },
  {
    label: 'Двойная связь',
    value: LinkFullDtoDirectionalTypeEnum.Bidirectional,
  },
]);

const rules = {
  name: ['required'],
  directionalType: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

function cancelClicked() {
  router.back();
}

async function onClickSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.abstract-product-item.toastCreated');
  let errorToastText = translate('page.abstract-product-item.toastErrorCreated');

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.abstract-product-item.toastUpdated');
      errorToastText = translate('page.abstract-product-item.toastErrorUpdated');

      await api.link.type.update1(id as string, form.value);
    } else {
      await api.link.type.createLinkType(form.value);
    }

    toastStore.addToast({ title: successToastText });

    router.back();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  }
}

onMounted(async () => {
  try {
    isLoading.value = true;

    const { id } = route.params;

    if (id !== CREATE_MODE) {
      const { data } = await api.link.type.findById1(id as string);

      form.value = data;
    }
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss">
.release-form-item {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }
}
</style>
