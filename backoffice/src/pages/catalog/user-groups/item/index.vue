<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    @save="touchForm"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.id"
      :class="b('input')"
      disabled
      placeholder=""
      tooltip-text="1"
      :label="$t('page.user-groups-item.id')"
      :error-message="errorMessages['id']"
      @blur="validationTouch('id')"
    />

    <formInput
      v-model:value="form.name"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.user-groups-item.name')"
      :placeholder="$t('page.user-groups-item.namePlaceholder')"
      :rules="rules.name"
      :error-message="errorMessages['name']"
      @blur="validationTouch('name')"
    />

    <formSelect
      v-model:value="form.groupId"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.user-groups-item.parentGroup')"
    />

    <addProductsForm :class="b('input')" />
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
import { formSelect } from '@/components/form/select';
import { addProductsForm } from '@/pages/shared/add-products-form';

const { b } = useStyle('units-measurement');

const route = useRoute();
const router = useRouter();

const form = ref({
  id: '',
  name: '',
  groupId: '',
});

const rules = {
  name: ['required'],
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
