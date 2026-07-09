<template>
  <button
    :class="b({ color, 'is-loading': isLoading })"
    type="button"
    :style="currentStyle"
    :disabled="disabled"
  >
    <UiSpinLoader v-if="isLoading" :size="20" :class="b('loader', { color })" />
    <SvgIcon v-if="icon" :class="b('icon')" :name="icon" />
    <span v-if="name === addToCartDesktopText">
      <span :class="b('cart-text-desktop')">
        {{ addToCartDesktopText }}
      </span>
      <span :class="b('cart-text-mobile')">
        {{ addToCartMobileText }}
      </span>
    </span>
    <span v-else :class="b('name')">{{ name }}</span>
  </button>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { BtnColors, BtnSizes } from './model';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import {
  addToCartDesktopText,
  addToCartMobileText,
} from '~/features//product-card-grid/model.ts';
import { UiSpinLoader } from '~/shared/ui/spin-loader';

const props = defineProps({
  name: {
    type: String,
    default: '',
  },
  size: {
    type: String as PropType<BtnSizes>,
    default: BtnSizes.Medium,
  },
  color: {
    type: String as PropType<BtnColors>,
    default: BtnColors.AmethystPurple,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: String as PropType<keyof typeof SvgIcons>,
    default: undefined,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});

const styleBySize: Record<BtnSizes, Record<string, string>> = {
  // строчки тоже скушает вместо объекта внутри keyof BtnSize
  Expends: {
    height: '44px',
    padding: '11px 20px',
    fontSize: '16px',
    width: '100%',
  },
  ExpendsWithHeight: {
    height: '50px',
    padding: '14px 24px',
    fontSize: '16px',
    width: '100%',
  },
  '52px': {
    height: '52px',
    padding: '11px 20px',
    fontSize: '16px',
  },
  Medium: {
    height: '40px',
    padding: '0px 20px',
    fontSize: '14px',
  },
  Large: {
    width: '230px',
    height: '46px',
    padding: '0px 20px',
    fontSize: '14px',
  },
  Enormous: {
    width: '343px',
    height: '42px',
    padding: '12px 28px',
    fontSize: '14px',
  },
  Slim: { height: '40px', padding: '0 28px', fontSize: '14px' },
  VerySlim: { padding: '7px 20px', fontSize: '16px' },
};

const currentStyle = computed(() => styleBySize[props.size] || {});

const { b } = useStyle('ui-button');
</script>

<style lang="scss" scoped>
$block: ui-button;

.#{$block} {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-radius: 40px;
  font-style: normal;
  border: none;
  -webkit-appearance: none;
  transition: background-color 0.25s;
  letter-spacing: 0.16px;
  font-family: Manrope, serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 130%; /* 18.2px */

  @include tablet {
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__icon {
    color: color(white);
  }

  &--color--amethyst-purple {
    background-color: color('amethyst-purple');
    color: color('white');

    @include hover {
      background-color: color('bluebell');
    }

    &:disabled {
      background-color: color('lavender-mist');
    }
  }

  &--color--ghost-lavender {
    background-color: color('ghost-lavender');
    color: color('amethyst-purple');

    @include hover {
      background-color: color('ice-moon');
    }

    &:disabled {
      background-color: color('snowdrift');
      color: color('wisteria-cloud');
    }
  }

  &__cart-text-desktop {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__cart-text-mobile {
    display: block;

    @include tablet {
      display: none;
    }
  }

  &__name {
    font-size: 14px;

    @include tablet {
      font-size: 16px;
    }
  }

  &__loader {
    position: absolute;

    &--color--amethyst-purple {
      color: color(white);
    }

    &--color--ghost-lavender {
      color: color(amethyst-purple);
    }
  }

  &--is-loading,
  &.#{$block}--is-loading {
    color: transparent;
    cursor: default;
    pointer-events: none;
    user-select: none;
  }
}
</style>
