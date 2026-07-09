<template>
  <div :class="b('')">
    <span :class="b('sub-title')">
      После завершения процедуры доступ к личному кабинету, подпискам, платежам
      и платёжным картам будет закрыт без возможности восстановления. Если вы
      уверены, что хотите удалить все персональные данные, введите для
      подтверждения ваш номер телефона.
    </span>

    <UiInput
      v-model="phone"
      label="Номер телефона"
      placeholder="+7 (999) 999-99-99"
      :error-text="phoneNumberErrorText"
      :error="isPhoneNumberError"
      :preset="!!phone"
      autocomplete="on"
      :input-type="'phone'"
      :with-icon="true"
      :width="'100%'"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiInput } from '~/shared/ui/input';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';

const emit = defineEmits(['canConfirm']);

const { b } = useStyle('delete-personal-data-modal-content');

const phone = ref<string>('');
const isPhoneNumberError = ref<boolean>(false);
const phoneNumberErrorText = ref<string>('');

const formattedPhone = computed(() => {
  return phone.value.replace(/\)| |\(| |-/g, '').replace('+', '');
});

watch(formattedPhone, (value) => {
  if (value === String(globalStore.getClient?.phone)) {
    emit('canConfirm', true);
  } else {
    emit('canConfirm', false);
  }
});

const globalStore = useGlobalStore();
</script>

<style scoped lang="scss">
$block: 'delete-personal-data-modal-content';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__sub-title {
    color: color('base-secondary');
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
  }
}
</style>
