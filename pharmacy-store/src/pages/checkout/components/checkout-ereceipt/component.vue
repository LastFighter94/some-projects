<template>
  <div :class="b(true)">
    <FormSwitcher
      :value="ereceiptSwitcherValue"
      @update:value="setEereceiptArgeement"
    />
    <p :class="b('regular-text')">{{ $t('bonusProgram.getElChecks') }}</p>
  </div>
</template>

<script setup lang="ts">
import { FormSwitcher } from '@/shared/ui/form/switcher';
import { useStyle } from '@/shared/lib/style.ts';
import { userApi, useUserStore } from '@/entities/user';

const userStore = useUserStore();

const ereceiptSwitcherValue = ref<boolean>(
  userStore.agremeents.ereceipt || false,
);

function setEereceiptArgeement(value: boolean) {
  ereceiptSwitcherValue.value = value;

  userApi.updateUserAgreements({
    ...userStore.agremeents,
    ereceipt: ereceiptSwitcherValue.value,
  });
}

const { b } = useStyle('e-checks-block');
</script>

<style scoped lang="scss">
$block: e-checks-block;

.#{$block} {
  @include tablet {
    margin-top: -20px;
  }

  &__regular-text {
    @include fontCapture;
    line-height: 20px;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }
}

.#{$block}--theme--gz {
  padding: 12px;
  border-radius: 12px;
  background: color(blue-gray-fon);
  display: flex;
  gap: 12px;
  align-items: center;
}

.#{$block}--theme--366 {
  border-radius: 20px;
  background: color(sky-blue);
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
}
</style>
