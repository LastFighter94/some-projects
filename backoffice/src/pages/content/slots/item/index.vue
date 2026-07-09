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
      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :label="$t('page.articles-item.id')"
            :placeholder="$t('page.articles-item.generated')"
            disabled
            :class="b('item')"
          />

          <formTextarea
            v-model:value="form.name"
            :label="$t('page.slots-item.name')"
            :class="b('item')"
            :rules="rules.name"
            :error-message="errorMessages['name']"
            @blur="validationTouch('name')"
          />

          <formTextarea
            v-model:value="form.code"
            :label="$t('page.slots-item.code')"
            :class="b('item')"
            :rules="rules.code"
            :disabled="isEdit"
            :error-message="errorMessages['code']"
            @blur="validationTouch('code')"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.slots-item.local')"
            :class="b('item')"
            :error-message="errorMessages['locales']"
            is-multiple
            :rules="rules.locales"
            :options="localeOptions"
            :is-loading="isLoadingLocale"
            :disabled="isEdit"
            @blur="validationTouch('locales')"
          />
        </div>
        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.active"
            :label="$t('page.articles-item.activity')"
            :class="b('item')"
          />

          <div :class="b('sizes')">
            <div :class="b('sizes-title')">{{ $t('page.slots-item.desktop') }}</div>

            <div :class="b('sizes-row')">
              <formInput
                v-model:value="form.width"
                :label="$t('page.slots-item.width')"
                :rules="rules.width"
                :error-message="errorMessages['width']"
                :disabled="isEdit"
                @blur="validationTouch('width')"
              />
              <formInput
                v-model:value="form.height"
                :label="$t('page.slots-item.height')"
                :rules="rules.height"
                :error-message="errorMessages['height']"
                :disabled="isEdit"
                @blur="validationTouch('height')"
              />
            </div>
          </div>

          <div :class="b('sizes')">
            <div :class="b('sizes-title')">{{ $t('page.slots-item.tablet') }}</div>

            <div :class="b('sizes-row')">
              <formInput
                v-model:value="form.tabletWidth"
                :label="$t('page.slots-item.width')"
                :rules="rules.tabletWidth"
                :error-message="errorMessages['tabletWidth']"
                :disabled="isEdit"
                @blur="validationTouch('tabletWidth')"
              />
              <formInput
                v-model:value="form.tabletHeight"
                :label="$t('page.slots-item.height')"
                :rules="rules.tabletHeight"
                :error-message="errorMessages['tabletHeight']"
                :disabled="isEdit"
                @blur="validationTouch('tabletHeight')"
              />
            </div>
          </div>

          <div :class="b('sizes')">
            <div :class="b('sizes-title')">{{ $t('page.slots-item.mobile') }}</div>

            <div :class="b('sizes-row')">
              <formInput
                v-model:value="form.mobileWidth"
                :label="$t('page.slots-item.width')"
                :rules="rules.mobileWidth"
                :error-message="errorMessages['mobileWidth']"
                :disabled="isEdit"
                @blur="validationTouch('mobileWidth')"
              />
              <formInput
                v-model:value="form.mobileHeight"
                :label="$t('page.slots-item.height')"
                :rules="rules.mobileHeight"
                :error-message="errorMessages['mobileHeight']"
                :disabled="isEdit"
                @blur="validationTouch('mobileHeight')"
              />
            </div>
          </div>
        </div>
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
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { composableParams } from '@/pages/content/model';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { BannerSlot } from '@/api/generated/cms';

const { b } = useStyle('legal-entites');

const toastStore = useStatusToastStore();

const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: undefined,
  name: '',
  code: '',
  locales: [],
  active: true,
  width: '',
  height: '',
  mobileWidth: '',
  mobileHeight: '',
  tabletWidth: '',
  tabletHeight: '',
});

const isLoading = ref(false);

const rules = computed(() => {
  const { width, height, mobileWidth, mobileHeight, tabletHeight, tabletWidth } = form.value;

  const commonItems = {
    name: ['required'],
    code: ['required'],
    locales: ['required'],
  };

  const items = {
    ...commonItems,
    width: ['required'],
    height: ['required'],
    mobileWidth: ['required'],
    mobileHeight: ['required'],
    tabletWidth: ['required'],
    tabletHeight: ['required'],
  };

  if (width && height) {
    return {
      ...commonItems,
      width: ['required'],
      height: ['required'],
      mobileWidth: [],
      mobileHeight: [],
      tabletWidth: [],
      tabletHeight: [],
    };
  }

  if (mobileHeight && mobileWidth) {
    return {
      ...commonItems,
      width: [],
      height: [],
      mobileWidth: ['required'],
      mobileHeight: ['required'],
      tabletWidth: [],
      tabletHeight: [],
    };
  }

  if (tabletHeight && tabletWidth) {
    return {
      ...commonItems,
      width: [],
      height: [],
      mobileWidth: [],
      mobileHeight: [],
      tabletWidth: ['required'],
      tabletHeight: ['required'],
    };
  }

  return items;
});

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление слота?';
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

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.slots-item.toastCreated');
  let errorToastText = translate('page.slots-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.slots-item.toastUpdated');
      errorToastText = translate('page.slots-item.toastErrorUpdated');

      await api.cms.bannerSlots.updateBannerSlot(String(id), formData());
    } else {
      await api.cms.bannerSlots.createBannerSlot(formData());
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

function formData():BannerSlot {
  return {
    ...form.value,
    width: Number(form.value.width),
    height: Number(form.value.height),
    mobileWidth: Number(form.value.mobileWidth),
    mobileHeight: Number(form.value.mobileHeight),
    tabletWidth: Number(form.value.tabletWidth),
    tabletHeight: Number(form.value.tabletHeight),
  };
}

onMounted(async () => {
  fetchLocaleOptions(composableParams);

  const { id } = route.params;

  if (id !== CREATE_MODE) {
    const { data } = await api.cms.bannerSlots.getBannerSlotById(String(id));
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

  &__sizes-row {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  &__sizes-title {
    @include fontSemi14;

    margin-bottom: 8px;
  }
}
</style>
