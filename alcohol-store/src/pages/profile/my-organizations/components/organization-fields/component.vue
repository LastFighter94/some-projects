<template>
  <div :class="b()">
    <UiInput
      v-model="form.kpp"
      :class="b('kpp-input')"
      class="with-margin"
      input-type="text"
      label="КПП*"
      placeholder="Введите КПП"
    />

    <UiInput
      v-model="form.organizationName"
      :class="b('organization-name-input')"
      class="with-margin"
      input-type="text"
      label="Название организации*"
      placeholder="Введите название организации"
    />

    <UiInput
      v-model="form.legalAddress"
      :class="b('legal-address-input')"
      class="with-margin"
      input-type="text"
      label="Юридический адрес*"
      placeholder="Введите юридический адрес"
    />

    <UiCheckbox
      v-model:value="form.checkbox"
      class="with-margin"
      label="Совпадает с фактическим"
    />

    <UiInput
      v-if="form.checkbox"
      v-model="form.factAddress"
      :class="b('fact-address-input')"
      class="with-margin"
      input-type="text"
      label="Фактический адрес"
      placeholder="Введите фактический адрес"
    />
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import { UiInput } from '~/shared/ui/ui-input/input';
import { UiCheckbox } from '~/shared/ui/checkbox';
import { useStyle } from '~/shared/lib/style';

const form = reactive({
  kpp: '',
  organizationName: '',
  legalAddress: '',
  factAddress: '',
  checkbox: false,
});

watch(
  () => form.legalAddress,
  (address) => {
    if (form.checkbox) form.factAddress = address ?? '';
  },
);

watch(
  () => form.checkbox,
  (checked) => {
    if (checked) {
      form.factAddress = form.legalAddress ?? '';
    }
  },
  { immediate: true },
);

const { b } = useStyle('organization-fields');
</script>

<style scoped lang="scss">
$block: 'organization-fields';

.#{$block} {
}

.with-margin {
  margin-top: 12px;
}
</style>
