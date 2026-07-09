<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          v-model:value="form.id"
          :class="b('input')"
          tooltip-text="1"
          :placeholder="$t('page.i13n-storehouse-brand-item.generated')"
          :label="$t('page.i13n-storehouse-brand-item.id')"
          disabled
        />

        <formInput
          v-model:value="form.name"
          :class="b('input')"
          :label="$t('page.i13n-storehouse-brand-item.name')"
          :rules="rules.name"
          :error-message="errorMessages['name']"
          @blur="validationTouch('name')"
        />

        <formInput
          v-model:value="form.code"
          :class="b('input')"
          :label="$t('page.i13n-storehouse-brand-item.code')"
          :rules="rules.code"
          :error-message="errorMessages['code']"
          @blur="validationTouch('code')"
        />
      </div>

      <div :class="b('column')">
        <formUploadFile
          v-model:value="logo"
          accept="image/*"
          :view="FormUploadFileViews.secondary"
          :groups="iconGroups"
          :is-image-file="true"
          :is-loading="isLoadingIcon"
          :label="$t('page.i13n-storehouse-brand-item.logoUrl')"
          @select-files="onSelectIconFile"
          @select-from-library="onSelectIconFileFromLibrary"
        />

        <formInput
          v-model:value="form.markerColor"
          is-color-picker
          :class="b('input', { color: true })"
          :label="$t('page.i13n-storehouse-brand-item.markerColor')"
        />
      </div>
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
import { initVuelidate } from '@/utils/validations';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { ChooseFromLibraryParams, FormUploadFileViews } from '@/components/form/upload-file/model.ts';
import { MultimediaFormatted, MultimediaGroup } from '@/composables/multimedia/model.ts';
import { useMultimedia } from '@/composables/multimedia';
import { FormUploadTypeGroupsItem } from '@/components/form/upload-type/model';
import { formUploadFile } from '@/components/form/upload-file';
import { ProductPhotoSizes } from '@/api/model/product';

const { b } = useStyle('i13n-storehouse-brand-item');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: undefined,
  name: '',
  code: '',
  logoUrl: '',
  markerColor: '#000000',
});

const logo = ref();

const rules = {
  name: ['required'],
  code: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();
const multimedia = useMultimedia();

const isLoading = ref(false);
const isLoadingIcon = ref(false);

const iconGroups:FormUploadTypeGroupsItem[] = [
  {
    label: translate('ui.upload-type.image'),
    value: MultimediaGroup.catalogIcon,
  },
];

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление бренда склада?';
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

async function onSelectIconFile(files: Array<File>) {
  isLoadingIcon.value = true;
  const res = await multimedia.upload(files[0], MultimediaGroup.catalogIcon);
  isLoadingIcon.value = false;

  if (res?.formatted) {
    logo.value = res?.formatted as MultimediaFormatted;
    form.value.logoUrl = res?.formatted[ProductPhotoSizes.original];
  }
}

function onSelectIconFileFromLibrary({ files }: ChooseFromLibraryParams) {
  const file = files[0];

  if (file && file.formatted) {
    logo.value = file?.formatted as MultimediaFormatted;
    form.value.logoUrl = file?.formatted[ProductPhotoSizes.original];
  }
}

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

  let successToastText = translate('page.i13n-storehouse-brand-item.toastCreated');
  let errorToastText = translate('page.i13n-storehouse-brand-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.i13n-storehouse-brand-item.toastUpdated');
      errorToastText = translate('page.i13n-storehouse-brand-item.toastErrorUpdated');

      await api.locale.storehouseBrand.updateBrand(Number(id), form.value);
    } else {
      await api.locale.storehouseBrand.addBrand(form.value);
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

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;

      const { data } = await api.locale.storehouseBrand.getBrandById(Number(id));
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
.i13n-storehouse-brand-item {
  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__input {
    margin-bottom: 24px;
    max-width: 640px;

    &--color {
      margin-top: 24px;
      width: 250px;
    }
  }

  &__row-block {
    max-width: 640px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 8px;
    margin-bottom: 24px;
    align-items: flex-end;
  }
}
</style>
