<template>
  <div :class="b()" @click="onClose">
    <div :class="b('wrapper')">
      <div :class="b('top')">
        <div :class="b('line')" />
        <SvgIcon
          width="20"
          height="20"
          name="exit"
          :class="b('close')"
          @click="onClose"
        />
      </div>

      <div :class="b('center')">
        <p :class="b('address')">ул. Симонова, д. 256, лит. А</p>
        <p :class="b('schedule')">Ежедневно 9:00–18:00</p>
      </div>

      <UiButton
        :class="b('button')"
        name="Подробнее"
        :size="BtnSizes.VerySlim"
        @click="onMoreDetail"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['close', 'more-detail']);

function onClose() {
  emits('close');
}

function onMoreDetail() {
  emits('more-detail');
}
const { b } = useStyle('mobile-store-info-modal');
</script>

<style scoped lang="scss">
$block: 'mobile-store-info-modal';

.#{$block} {
  display: flex;
  align-items: flex-end;
  position: fixed;
  background-color: color(dark-violet, 0.5);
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
    background-color: color(white);
    border-radius: 24px 24px 0 0;
  }

  &__top {
    position: relative;
    display: flex;
    justify-content: center;
  }

  &__line {
    width: 36px;
    height: 5px;
    border-radius: 50px;
    background-color: color(charcoal);
  }

  &__close {
    position: absolute;
    top: -10px;
    right: 0;
  }

  &__center {
    margin-top: 10px;
  }

  &__address {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__schedule {
    margin-top: 8px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__button {
    margin-top: 16px;
    width: 100%;
    height: 40px;
  }
}
</style>
