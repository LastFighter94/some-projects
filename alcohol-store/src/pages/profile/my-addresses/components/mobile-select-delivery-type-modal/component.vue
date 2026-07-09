<template>
  <div :class="b()">
    <div :class="b('wrapper')">
      <div :class="b('top')">
        <p :class="b('title')">
          Добавление адреса
          <SvgIcon name="exit" :class="b('close')" @click="onExit" />
        </p>
        <p :class="b('text')">Выберите способ доставки заказа</p>
      </div>

      <div :class="b('bottom')">
        <UiButton
          :class="b('button-delivery')"
          name="Доставка курьером"
          :size="BtnSizes.VerySlim"
          :color="BtnColors.GhostLavender"
          @click="onCourierDelivery"
        />
        <UiButton
          :class="b('button-store')"
          name="Магазин"
          :size="BtnSizes.VerySlim"
          :color="BtnColors.GhostLavender"
          @click="onStore"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emit = defineEmits<{
  (event: 'exit'): void;
  (event: 'courier-delivery'): void;
  (event: 'on-store'): void;
}>();

function onExit() {
  emit('exit');
}

function onCourierDelivery() {
  emit('courier-delivery');
}

function onStore() {
  emit('on-store');
}

const { b } = useStyle('mobile-select-delivery-type');
</script>

<style scoped lang="scss">
$block: 'mobile-select-delivery-type';

.#{$block} {
  display: flex;
  align-items: flex-end;
  position: fixed;
  background-color: color(dark-grey);
  width: 100%;
  height: 100%;
  inset: 0;
  z-index: 10001;

  @include small-desktop {
    display: none;
  }

  &__wrapper {
    width: 100%;
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    padding: 20px;
    gap: 8px;
    background-color: color(white);
    border-radius: 24px 24px 0 0;
  }

  &__title {
    display: flex;
    justify-content: space-between;
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;
  }

  &__text {
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
  }

  &__button-delivery,
  &__button-store {
    width: 100%;
    height: 46px;
  }

  &__button-delivery {
    margin-top: 16px;
  }

  &__button-store {
    margin-top: 12px;
  }
}
</style>
