<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    @save="touchForm"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.codeInPim"
      :class="b('input')"
      disabled
      :placeholder="$t('page.connections-between-ids-in-pim-item.textPlaceholder')"
      tooltip-text="1"
      :label="$t('page.connections-between-ids-in-pim-item.codeInPim')"
      :error-message="errorMessages['codeInPim']"
      @blur="validationTouch('codeInPim')"
    />

    <formInput
      v-model:value="form.codeInSystem"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.connections-between-ids-in-pim-item.codeInSystem')"
      :placeholder="$t('page.connections-between-ids-in-pim-item.textPlaceholder')"
      :error-message="errorMessages['codeInSystem']"
      @blur="validationTouch('codeInSystem')"
    />

    <formInput
      v-model:value="form.nameSystem"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.connections-between-ids-in-pim-item.nameSystem')"
      :placeholder="$t('page.connections-between-ids-in-pim-item.textPlaceholder')"
      :error-message="errorMessages['nameSystem']"
      @blur="validationTouch('nameSystem')"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';

const { b } = useStyle('units-measurement');

const route = useRoute();
const router = useRouter();

const form = ref({
  codeInPim: '',
  codeInSystem: '',
  nameSystem: '',
});

const rules = {
  codeInPim: ['required'],
  codeInSystem: ['required'],
  nameSystem: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

function cancelClicked() {
  router.back();
}
</script>

<style scoped lang="scss">
.units-measurement {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }
}
</style>
