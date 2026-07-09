<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    :is-loading="isLoading"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.id"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.fonts-item.id')"
      disabled
    />

    <formInput
      v-model:value="form.font"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.fonts-item.font')"
      :placeholder="$t('page.fonts-item.fontPlaceholder')"
      :rules="rules.font"
      :error-message="errorMessages['font']"
      @blur="validationTouch('font')"
    />

    <div :class="b('row-block')">
      <formInput
        :label="$t('page.fonts-item.color')"
        v-model:value="form.color"
        maxlength="7"
        is-color-picker
        tooltip-text="1"
      />

      <formSelect
        v-model:value="form.size"
        :label="$t('page.fonts-item.size')"
        tooltip-text="1"
        :options="sizeOptions"
      />
    </div>

    <formSwitcher
      :label="$t('page.fonts-item.bold')"
      :class="b('input')"
      v-model:value="form.bold"
    />

    <formSwitcher
      :label="$t('page.fonts-item.underline')"
      :class="b('input')"
      v-model:value="form.underline"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { FormSelectOption } from '@/components/form/select/model';
import { formSwitcher } from '@/components/form/switcher';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';

const { b } = useStyle('fonts');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();

const form = ref({
  id: '',
  font: '',
  color: '#000000',
  size: '',
  bold: false,
  underline: false,
});

const isLoading = ref(false);

const rules = {
  // id: ['required'],
  font: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const sizeOptions = computed<Array<FormSelectOption>>(() => {
  return new Array(5).fill('').map((_, index) => {
    return {
      label: `${12 + index}px`,
      value: String(12 + index),
    };
  });
});

function cancelClicked() {
  router.back();
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.fonts-item.toastCreated');
  let errorToastText = translate('page.fonts-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const data = {
      bold: form.value.bold,
      color: form.value.color,
      font: form.value.font,
      size: Number(form.value.size),
      underlined: form.value.underline,
    };

    if (id !== CREATE_MODE) {
      successToastText = translate('page.fonts-item.toastUpdated');
      errorToastText = translate('page.fonts-item.toastErrorUpdated');

      await api.locale.fonts.update4(Number(id), data);
    } else {
      await api.locale.fonts.create4(data);
    }

    toastStore.addToast({ title: successToastText });

    cancelClicked();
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
    const { data } = await api.locale.fonts.getById4(Number(id));

    // @ts-ignore
    form.value = {
      id: String(data.id),
      bold: data.bold as boolean,
      color: data.color as string,
      font: data.font as string,
      size: String(data.size),
      underline: data.underlined as boolean,
    };
  }
});

</script>

<style scoped lang="scss">
.fonts {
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
  }
}
</style>
