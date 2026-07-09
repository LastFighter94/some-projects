<template>
  <div :class="b()">
    <SvgIcon
      :class="b('icon')"
      name="warningCircle"
      role="button"
      tabindex="0"
      @click="toggle"
    />

    <div :class="b('desktop')">
      <div :class="b('info-block', { closed: !isOpen })">
        <p :class="b('text')">{{ text }}</p>
        <SvgIcon name="exit" :class="b('close')" @click="close" />
      </div>
    </div>

    <div :class="b('mobile', { 'mobile-closed': !isOpen })" @click.self="close">
      <div :class="b('mobile-wrapper')">
        <p :class="b('mobile-text')">
          {{ textMobile }}
        </p>
        <SvgIcon name="exit" :class="b('close')" @click="close" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  text?: string;
  textMobile?: string;
}>();

const isOpen = ref(false);

function toggle() {
  isOpen.value = !isOpen.value;
}
function close() {
  isOpen.value = false;
}

const { b } = useStyle('ui-tooltip');
</script>

<style scoped lang="scss">
$block: 'ui-tooltip';

.#{$block} {
  display: flex;
  align-items: center;
  justify-content: center;

  &__desktop {
    display: none;
    position: relative;

    @include tablet {
      display: block;
    }
  }

  &__info-block {
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    padding: 16px 20px;
    gap: 12px;
    border-radius: 16px;
    background: color(white);
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
    position: absolute;
    right: -7px;
    bottom: 12px;
    z-index: 1;

    &--closed {
      display: none;
    }
  }

  &__text {
    min-width: 244px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__icon {
    cursor: pointer;
    transition: color 0.2s;

    @include hover {
      color: color(amethyst-purple);
    }
  }

  &__close {
    color: color(text-sc-two);
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }
  }

  &__mobile {
    display: flex;
    align-items: flex-end;
    position: fixed;
    background-color: color(dark-grey);
    width: 100%;
    height: 100%;
    inset: 0;
    z-index: 1002;

    @include small-desktop {
      display: none;
    }

    &-wrapper {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 20px;
      gap: 8px;
      background-color: color(white);
      border-radius: 24px 24px 0 0;
    }

    &-text {
      color: color(dark-violet);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;
    }

    &--mobile-closed {
      display: none;
    }
  }
}
</style>
