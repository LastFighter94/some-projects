<template>
  <div :class="b()">
    <div :class="b('wrapper')">
      <div :class="b('top')">
        <span :class="b('line')" />
        <SvgIcon
          name="exit"
          :class="b('icon-exit')"
          width="20"
          height="20"
          @click="onExit"
        />
      </div>
      <div :class="b('body')">
        <p :class="b('address')">{{ address || '' }}</p>
        <p :class="b('schedule')">{{ schedule || '' }}</p>
      </div>
      <UiButton
        :class="b('button')"
        name="Подробнее"
        :size="BtnSizes.VerySlim"
        @click="onMoreDetails"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';

defineProps<{
  address?: string;
  schedule?: string;
}>();

function onExit() {
  emits('exit');
}

function onMoreDetails() {
  emits('more-details');
}

const emits = defineEmits(['exit', 'more-details']);

const { b } = useStyle('map-store-info');
</script>

<style scoped lang="scss">
$block: 'map-store-info';

.#{$block} {
  position: absolute;
  z-index: 100;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  @include small-desktop {
    display: none;
  }

  &__wrapper {
    background-color: color(white);
    border-radius: 24px 24px 0 0;
    padding: 20px;
  }

  &__top {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__line {
    width: 36px;
    height: 5px;
    background-color: color(grey-line);
    border-radius: 10px;
  }

  &__icon-exit {
    position: absolute;
    right: 10px;
    top: -7px;
  }

  &__body {
    margin-top: 16px;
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
