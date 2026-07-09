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
      <div :class="b('title')">{{ $t('page.news-item.mainData') }}</div>

      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :label="$t('page.news-item.id')"
            :placeholder="$t('page.news-item.generated')"
            disabled
            :class="b('item')"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.news-item.locale')"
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
            :label="$t('page.news-item.header')"
            :class="b('item')"
            :rules="rules.title"
            :error-message="errorMessages['title']"
            @blur="validationTouch('title')"
          />

          <formTextarea
            v-model:value="form.seoCode"
            :label="$t('page.news-item.seo')"
            :class="b('item')"
            :rules="rules.seoCode"
            :error-message="errorMessages['seoCode']"
            @blur="validationTouch('seoCode')"
          />

          <formSelect
            v-model:value="form.regionIds as Array<SelectValue>"
            :label="$t('page.news.region')"
            :class="b('item', { 'with-description': true })"
            :placeholder="translate('page.news.allRegions')"
            is-multiple
            hide-select-all
            :async-options-composable="useRegionOptions"
          />
          <p :class="b('description')">
            {{ $t('page.news-item.regionsDescription') }}
          </p>
        </div>
        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.active"
            :label="$t('page.news-item.activity')"
            :class="b('item')"
          />

          <formDatepicker
            v-model:value="form.createdAt"
            :label="$t('page.articles-item.created')"
            :class="b('item')"
          />

          <formUploadFile
            v-model:value="form.teaserImage"
            accept="image/*"
            :is-loading="isLoadingFile.teaserImage"
            :label="$t('page.news-item.imageAnnouncement')"
            :class="b('item')"
            is-image-file
            can-clear
            @select-files="($event: File[]) => onSelectFile($event, 'teaserImage')"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.news-item.contentData') }}</div>

      <div :class="b('uploader')">
        <formUploadFile
          v-model:value="form.pageImage"
          accept="image/*"
          :is-loading="isLoadingFile.pageImage"
          :label="$t('page.news-item.imagePreview')"
          is-image-file
          can-clear
          @select-files="($event: File[]) => onSelectFile($event, 'pageImage')"
        />
      </div>

      <formEditor
        v-model:value="form.content"
        :async-upload-image="multimedia.uploadEditorImage(MultimediaGroup.articlesImage)"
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
import { useRegionOptions } from '@/composables/async-data-options/useRegionOptions';
import { SelectValue } from '@/components/form/select/model';

const { b } = useStyle('legal-entites');

const toastStore = useStatusToastStore();
const multimedia = useMultimedia();

const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: undefined,
  title: '',
  seoCode: '',
  createdAt: new Date().toISOString(),
  locales: [],
  regionIds: [],
  teaserImage: {},
  pageImage: {},
  content: '',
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
  seoCode: ['required', 'seoCode'],
  // teaserImage: ['required'],
  // pageImage: ['required'],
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

async function onSelectFile(files: File[], key: string) {
  // @ts-ignore
  isLoadingFile.value[key] = true;
  const res = await multimedia.upload(files[0], MultimediaGroup.articlesPreviewImage);

  if (res?.formatted) {
    // @ts-ignore
    form.value[key] = {
      name: res.name,
      links: res.formatted,
    };
  }
  // @ts-ignore
  isLoadingFile.value[key] = false;
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.articles-item.toastCreated');
  let errorToastText = translate('page.articles-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.articles-item.toastUpdated');
      errorToastText = translate('page.articles-item.toastErrorUpdated');

      await api.cms.news.updateNews(String(id), form.value);
    } else {
      await api.cms.news.createNews(form.value);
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
    const { data } = await api.cms.news.getNewsById(String(id));

    // @ts-ignore
    form.value = data;
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.legal-entites {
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

    &--with-description {
      margin-bottom: 0;
    }
  }

  &__uploader {
    margin-bottom: 24px;
    width: 520px;
  }

  &__row {
    display: flex;
    gap: 8px;
  }

  &__description {
    @include font12;
    margin: 0;
  }
}
</style>
