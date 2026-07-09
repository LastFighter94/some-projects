<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    without-background
    @save="onSave"
    @cancel="onCancel"
  >
    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.promotions-item.mainData') }}</div>

      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :label="$t('page.promotions-item.id')"
            :placeholder="$t('page.promotions-item.generated')"
            disabled
            :class="b('item')"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.promotions-item.locale')"
            :error-message="errorMessages['locales']"
            :class="b('item')"
            is-multiple
            :rules="rules.locales"
            :options="localeOptions"
            :is-loading="isLoadingLocale"
            @blur="validationTouch('locales')"
          />

          <formTextarea
            v-model:value="form.title"
            :label="$t('page.promotions-item.header')"
            :class="b('item')"
            :rules="rules.title"
            :error-message="errorMessages['title']"
            @blur="validationTouch('title')"
          />

          <formTextarea
            v-model:value="form.seoCode"
            :label="$t('page.promotions-item.seo')"
            :class="b('item')"
            :rules="rules.seoCode"
            :error-message="errorMessages['seoCode']"
            @blur="validationTouch('seoCode')"
          />

          <formSelect
            v-model:value="form.regionIds"
            :label="$t('page.promotions-item.region')"
            :class="b('item')"
            is-multiple
            :async-options-composable="useRegionOptions"
          />

          <formInput
            v-model:value="form.sortIndex"
            :label="$t('page.promotions-item.index')"
            :class="b('item')"
            mask="sortIndex"
            tooltip-text="1"
            @blur="validationTouch('sortIndex')"
          />
        </div>
        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.active"
            :label="$t('page.promotions-item.activity')"
            :class="b('item')"
          />

          <div :class="b('row')">
            <formDatepicker
              v-model:value="form.startDate"
              :key="form.startDate"
              :label="$t('page.promotions-item.dateActivity')"
            />

            <formDatepicker
              v-model:value="form.endDate"
              :key="form.endDate"
            />
          </div>

          <div :class="b('item')">
            <formUploadFile
              v-model:value="form.teaserImage"
              accept="image/*"
              :is-loading="isLoadingFile.teaserImage"
              :label="$t('page.promotions-item.imageAnnouncement')"
              is-image-file
              can-clear
              @select-files="($event: File[]) => onSelectFile($event, 'teaserImage')"
            />
          </div>

          <formSwitcher
            v-model:value="form.showOnMainPage"
            :label="$t('page.promotions-item.displayOnMain')"
            :class="b('item')"
          />

          <formInput
            v-model:value="form.owner"
            :label="$t('page.promotions-item.owner')"
            :class="b('item')"
          />

          <formInput
            v-model:value="form.adId"
            :label="$t('page.promotions-item.adId')"
            :class="b('item')"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.promotions-item.contentData') }}</div>

      <div
        :class="b('uploader')"
      >
        <formUploadFile
          v-model:value="form.pageImage"
          accept="image/*"
          :is-loading="isLoadingFile.pageImage"
          :label="$t('page.promotions-item.imagePreview')"
          is-image-file
          can-clear
          @select-files="($event: File[]) => onSelectFile($event, 'pageImage')"
        />
      </div>

      <formEditor
        v-model:value="form.content"
        max-height="516px"
        :async-upload-image="multimedia.uploadEditorImage(MultimediaGroup.articlesImage)"
      />
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.placement-tabs-item.products') }}</div>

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
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { formDatepicker } from '@/components/form/datepicker';
import { formUploadFile } from '@/components/form/upload-file';
import { formEditor } from '@/components/form/editor';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { useMultimedia } from '@/composables/multimedia';
import { MultimediaGroup } from '@/composables/multimedia/model.ts';
import { composableParams } from '@/pages/content/model';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { AddProductsFormViews } from '@/pages/shared/add-products-form/model';
import { useRegionOptions } from '@/composables/async-data-options/useRegionOptions.ts';
import type { Promotion } from '@/api/generated/cms';
import { formatDate } from '@/helpers/date.ts';
import { mapByKeys } from '@/helpers/object';

const { b } = useStyle('promotions-item');

const toastStore = useStatusToastStore();
const multimedia = useMultimedia();

const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

type IMAGE_VARIANTS_TYPE = 'teaserImage' | 'pageImage'

const form = ref({
  id: undefined,
  title: '',
  seoCode: '',
  locales: [],
  content: '',
  owner: '',
  adId: '',
  teaserImage: {},
  pageImage: {},
  regionIds: [],
  startDate: formatDate(new Date(), 'YYYY-MM-DD'),
  endDate: formatDate(new Date(), 'YYYY-MM-DD'),
  showOnMainPage: true,
  mainPageTitle: '',
  sortIndex: 0,
  productIds: [],
  active: true,
});

const isLoading = ref(false);

const isLoadingFile = ref({
  teaserImage: false,
  pageImage: false,
});

const rules = {
  locales: ['required'],
  title: ['required'],
  seoCode: ['required', 'urlPath'],
  // imageUrl: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление новости?';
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

function onCancel() {
  setEditedData(form);

  if (isEdited.value) {
    isCancelModalVisible.value = true;
  } else {
    router.back();
  }
}

function goBack() {
  router.back();
}

async function onSelectFile(files: File[], key: IMAGE_VARIANTS_TYPE) {
  isLoadingFile.value[key] = true;
  const res = await multimedia.upload(files[0], MultimediaGroup.articlesPreviewImage);

  if (res?.formatted) {
    form.value[key] = {
      name: res.name,
      links: res.formatted,
    };
  }

  isLoadingFile.value[key] = false;
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.promotions-item.toastCreated');
  let errorToastText = translate('page.promotions-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.promotions-item.toastUpdated');
      errorToastText = translate('page.promotions-item.toastErrorUpdated');

      await api.cms.promotions.updatePromotion(String(id), formData());
    } else {
      await api.cms.promotions.createPromotion(formData());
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
  fetchLocaleOptions(composableParams);

  const { id } = route.params;

  if (id !== CREATE_MODE) {
    isLoading.value = true;
    const { data } = await api.cms.promotions.getPromotionById1(String(id));

    form.value = mapByKeys(form.value, data);

    isLoading.value = false;
  }

  setEditedData(form);
});

function formData(): Promotion {
  const changeTime = (dateTime: string, newtime: string) => {
    const date = dateTime.split('T')[0];
    return `${date}T${newtime}`;
  };

  return {
    ...form.value,
    startDate: changeTime(formatDate(form.value.startDate, 'YYYY-MM-DD'), '00:00:00'),
    endDate: changeTime(formatDate(form.value.endDate, 'YYYY-MM-DD'), '23:59:59'),
  };
}

</script>

<style scoped lang="scss">
.promotions-item {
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

  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__item {
    margin-bottom: 24px;
  }

  &__uploader {
    margin-bottom: 24px;
    width: 520px;
  }

  &__row {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    align-items: flex-end;
  }
}
</style>
