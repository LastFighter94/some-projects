<template>
  <catalogTemplatePageItem
    :is-create-page="!isEdit"
    :is-disabled-save-button="!isValidForm"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <blockCoverLoader :visible="isLoading" />

    <div :class="b('island')">
      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            disabled
            :placeholder="$t('page.auto-hints-item.willGenerated')"
            label="ID"
            :class="b('item')"
          />

          <formInput
            v-model:value="form.suggestion"
            :rules="rules.suggestion"
            :error-message="errorMessages['suggestion']"
            @blur="validationTouch('suggestion')"
            :label="$t('page.auto-hints-item.autoHint')"
            :class="b('item')"
          />
        </div>

        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.enabled"
            :label="$t('page.auto-hints-item.activity')"
            :class="b('item', { switch: true })"
          />

          <formInput
            v-model:value="form.rating"
            :label="$t('page.auto-hints.sortIndex')"
            :class="b('item', { 'after-switch': true })"
          />
        </div>
      </div>
    </div>

    <cancelFormModal
      v-if="isCancelModalVisible"
      v-model:visible="isCancelModalVisible"
      :title="$t('page.auto-hints-item.quitWithoutSave')"
      :subtitle="$t('page.auto-hints-item.quitWarning')"
      @cancel="goBack"
      @continue="isCancelModalVisible = false"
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
import { useStyle } from '@/utils/style.ts';
import { formSwitcher } from '@/components/form/switcher';
import { initVuelidate } from '@/utils/validations';
import { useStatusToastStore } from '@/features/base/status-toast';
import api from '@/api';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { SuggestionDto } from '@/api/generated/productSearch';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const form = ref<SuggestionDto>({
  id: undefined,
  suggestion: '',
  enabled: true,
  rating: 0,
});

const rules = {
  suggestion: ['required'],
};

const isLoading = ref(false);
const isCancelModalVisible = ref(false);
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

onMounted(async () => {
  try {
    isLoading.value = true;

    const { id } = route.params;

    if (id !== CREATE_MODE) {
      const { data } = await api.productSearch.suggestion.getById1(id as string);

      form.value = data;
    }
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }

  setEditedData(form.value);
});

function cancelClicked() {
  setEditedData(form.value);

  if (isEdited.value) {
    isCancelModalVisible.value = true;
  } else {
    goBack();
  }
}

function goBack() {
  router.back();
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.auto-hints-item.hintCreated');
  let errorToastText = translate('page.auto-hints-item.hintErrorCreated');

  try {
    const { id } = route.params;
    isLoading.value = true;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.auto-hints-item.hintUpdated');
      errorToastText = translate('page.auto-hints-item.hintErrorUpdated');

      await api.productSearch.suggestion.update1(id as string, form.value);
    } else {
      await api.productSearch.suggestion.create1(form.value);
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

const { b } = useStyle('auto-hints-item-page');
</script>

<style scoped lang="scss">
$block: auto-hints-item-page;

.#{$block} {
  &__island {
    padding: 20px 24px;
    background-color: color('white');
    border-radius: 12px;
    margin-bottom: 20px;
  }

  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__item {
    margin-bottom: 24px;

    &--switch {
      margin-top: 38px;
    }

    &--after-switch {
      margin-top: 38px;
    }
  }
}
</style>
