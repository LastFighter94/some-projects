<template>
  <div :class="b()">
    <div :class="b('left-side')">
      <SvgIcon :class="b('hide-on-mobile')" name="logout" />
      Section
    </div>
    <SvgIcon
      :class="b('hide-on-desktop')"
      name="arrowRight"
      :height="'16px'"
      :width="'16px'"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('ui-section');
</script>

<style lang="scss">
$block: 'ui-section';

.#{$block} {
  display: flex;
  width: 343px;
  align-items: center;
  flex-shrink: 0;
  border-radius: 12px;
  background: color('ghost-lavender');
  color: color('amethyst-purple');
  /* Desktop/SemiBold_16 */
  font-family: Manrope, serif;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
  height: 46px;
  padding: 16px 12px;
  justify-content: space-between;

  &__left-side {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
  }

  &__hide-on-mobile {
    display: none;
    @include tablet {
      display: block;
    }
  }

  &__hide-on-desktop {
    @include tablet {
      display: none;
    }
  }

  @include tablet {
    height: 44px;
    padding: 12px 24px;
  }
}
</style>
