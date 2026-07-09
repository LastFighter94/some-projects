<template>
  <div :class="b('mobile-popup-overlay')">
    <div :class="b('mobile-popup-header')">
      <slot name="head" />

      <template v-if="mockOptions">
        <h4>mock name</h4>
        <SvgIcon :name="'remove'" @click="() => test" />
      </template>
    </div>
    <div :class="b('mobile-popup-options')">
      <slot name="options" />

      <template v-if="mockOptions">
        <div
          v-for="(option, index) in ['test 1', 'test 2', 'test 3']"
          :key="index"
          :class="
            b('mobile-popup-option', {
              active: option === 'test 1',
              withBorder,
            })
          "
        >
          {{ option }}
          <SvgIcon
            v-if="option === 'test 1' && withCheckmark"
            name="checkmark"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('mobile-popup-options-block');

defineProps<{
  mockOptions?: boolean;
}>();

const withBorder = false;
const withCheckmark = true;

const test = () => {
  // eslint-disable-next-line no-console
  console.log('test');
};
</script>

<style scoped lang="scss">
$block: 'mobile-popup-options-block';

.#{$block} {
  &__mobile-popup-overlay {
    position: fixed;
    background: color('text-sc-two');
    top: 0;
    left: 0;
    z-index: 50000;
    width: 100%;
    height: 100%;
    overflow: hidden;
    display: flex;
    align-items: end;
    justify-content: end;
    flex-direction: column;

    @include small-desktop {
      display: none;
    }
  }

  &__mobile-popup-header {
    display: flex;
    padding: 20px 20px 16px 20px;
    gap: 8px;
    width: 100%;
    justify-content: space-between;
    border-radius: 24px 24px 0 0;
    background: color('white');
  }

  &__mobile-popup-options {
    width: 100%;
    background-color: color('white');
  }

  &__mobile-popup-option {
    display: flex;
    padding: 11px 20px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    /* Desktop/Medium_14 */
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */

    &--withBorder {
      border-bottom: color('low-grey');
    }

    &--active {
      background-color: color('soft-violet');
      color: color('amethyst-purple');
    }
  }
}
</style>
