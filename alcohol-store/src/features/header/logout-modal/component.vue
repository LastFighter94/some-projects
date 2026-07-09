<template>
  <div :class="b()">
    <p :class="b('title')">Выход из личного кабинета</p>
    <p :class="b('text')">
      Вы уверены, что хотите выйти из своего личного кабинета?
    </p>
    <div :class="b('buttons-wrapper')">
      <UiButton
        :class="b('button')"
        :size="BtnSizes.VerySlim"
        name="Да, выйти"
        @click="onLogout"
      />
      <UiButton
        :class="b('button')"
        :size="BtnSizes.VerySlim"
        :color="BtnColors.GhostLavender"
        name="Отменить"
        @click="onCancel"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['logout', 'cancel']);

function onLogout() {
  emits('logout');
}

function onCancel() {
  emits('cancel');
}

const { b } = useStyle('logout-modal');
</script>

<style scoped lang="scss">
$block: 'logout-modal';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__text {
    max-width: 325px;
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      max-width: unset;
      margin-top: 12px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__buttons-wrapper {
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__button {
    width: 164.5px;
    height: 46px;

    @include small-desktop {
      width: 200px;
      height: 50px;
    }
  }
}
</style>
