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
      <div :class="b('title')">{{ $t('page.articles-item.mainData') }}</div>

      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :label="$t('page.articles-item.id')"
            :placeholder="$t('page.articles-item.generated')"
            disabled
            :class="b('item')"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.articles-item.locale')"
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
            :label="$t('page.articles-item.header')"
            :class="b('item')"
            :rules="rules.title"
            :error-message="errorMessages['title']"
            @blur="validationTouch('title')"
          />

          <formTextarea
            v-model:value="form.seoCode"
            :label="$t('page.articles-item.seo')"
            :class="b('item')"
            :rules="rules.seoCode"
            :error-message="errorMessages['seoCode']"
            @blur="validationTouch('seoCode')"
          />

          <formInput
            v-model:value="form.sortIndex"
            :label="$t('page.articles-item.sortIndex')"
            :tooltip-text="$t('page.articles-item.sortIndexTooltip')"
            mask="sortIndex"
            :class="b('item')"
          />
        </div>
        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.active"
            :label="$t('page.articles-item.activity')"
            :class="b('item')"
          />

          <formDatepicker
            v-model:value="form.createdAt"
            :key="form.createdAt"
            :label="$t('page.articles-item.created')"
            :class="b('item')"
          />

          <formUploadFile
            v-model:value="form.teaserImage"
            accept="image/*"
            :is-loading="isLoadingFile"
            :label="$t('page.articles-item.image')"
            is-image-file
            can-clear
            :rules="rules.teaserImage"
            :error-message="errorMessages['teaserImage']"
            @select-files="onSelectFile"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.articles-item.contentData') }}</div>

      <formEditor
        v-model:value="form.content"
        :rules="rules.content"
        :error-message="errorMessages['content']"
        :async-upload-image="multimedia.uploadEditorImage(MultimediaGroup.articlesImage)"
        max-height="350px"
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
// import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { useMultimedia } from '@/composables/multimedia';
import { MultimediaGroup } from '@/composables/multimedia/model.ts';
import { composableParams } from '@/pages/content/model';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';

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
  content: '',
  sortIndex: 0,
  teaserImage: {},
  active: true,
});

const isLoading = ref(false);
const isLoadingFile = ref(false);

const rules = {
  locales: ['required'],
  title: ['required'],
  seoCode: ['required', 'seoCode'],
  teaserImage: ['required'],
  content: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление статьи?';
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

async function onSelectFile(files: File[]) {
  isLoadingFile.value = true;

  const res = await multimedia.upload(files[0], MultimediaGroup.articlesPreviewImage);

  if (res?.formatted) {
    form.value.teaserImage = {
      name: res.name,
      links: res.formatted,
    };
  }

  isLoadingFile.value = false;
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

      await api.cms.articles.updateArticle(String(id), form.value);
    } else {
      await api.cms.articles.createArticle(form.value);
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
    const { data } = await api.cms.articles.getArticleById(String(id));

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
  }
}
</style>
