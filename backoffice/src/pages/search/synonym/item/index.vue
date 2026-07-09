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
          :placeholder="$t('page.synonym-item.generated')"
          :label="$t('page.synonym-item.id')"
          disabled
        />

        <formInput
          v-model:value="form.synonymFrom"
          :class="b('input')"
          :label="$t('page.synonym-item.synonymFrom')"
          :rules="rules.synonymFrom"
          :error-message="errorMessages['synonymFrom']"
          @blur="validationTouch('synonymFrom')"
        />

        <formInput
          v-model:value="form.synonymTo"
          :class="b('input')"
          :label="$t('page.synonym-item.synonymTo')"
          :rules="rules.synonymTo"
          :error-message="errorMessages['synonymTo']"
          @blur="validationTouch('synonymTo')"
        />
      </div>

      <div :class="b('column')">
        <formSwitcher
          :label="$t('page.synonym-item.activity')"
          v-model:value="form.enabled"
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
import { formSwitcher } from '@/components/form/switcher';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';

const { b } = useStyle('synonym-item');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: undefined,
  synonymTo: '',
  synonymFrom: '',
  enabled: true,
});

const rules = {
  synonymFrom: ['required'],
  synonymTo: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isLoading = ref(false);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление синонима?';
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

  let successToastText = translate('page.synonym-item.toastCreated');
  let errorToastText = translate('page.synonym-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.synonym-item.toastUpdated');
      errorToastText = translate('page.synonym-item.toastErrorUpdated');

      await api.productSearch.synonym.update(id as string, form.value);
    } else {
      await api.productSearch.synonym.create(form.value);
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

      const { data } = await api.productSearch.synonym.getById(id as string);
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
.synonym-item {
  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__input {
    margin-bottom: 24px;
    max-width: 640px;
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
