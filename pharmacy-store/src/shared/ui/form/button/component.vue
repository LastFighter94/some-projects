<template>
  <button
    :type="type"
    :style="{ width: staticWidth }"
    :class="
      b(
        {
          'style-type': styleType,
          size,
          block,
          'is-loading': isLoading,
          animated,
        },
        true,
      )
    "
    v-bind="attrs"
  >
    <UiSpinLoader
      v-if="isLoading"
      :size="20"
      :class="b('loader', { 'style-type': styleType })"
    />

    <slot />

    <span v-if="animated" :class="b('light-ray')" />
  </button>
</template>

<script setup lang="ts">
import { ButtonHTMLAttributes, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { ButtonSize, ButtonStyle } from '@/shared/ui/form/button/model.ts';

const { b } = useStyle('form-button');

defineProps({
  type: {
    type: String as PropType<'submit' | 'reset' | 'button'>,
    default: 'button',
  },
  attrs: {
    type: Object as PropType<Omit<ButtonHTMLAttributes, 'type'> | null>,
    default: () => null,
  },
  styleType: {
    type: String as PropType<ButtonStyle>,
    default: ButtonStyle.FILLED,
  },
  /**
   * Размер
   */
  size: {
    type: String as PropType<ButtonSize>,
    default: ButtonSize.MEDIUM,
  },
  /**
   * На всю ширину
   */
  block: {
    type: Boolean,
    default: false,
  },
  /**
   * Лоадер
   */
  isLoading: {
    type: Boolean,
    default: false,
  },
  staticWidth: {
    type: String as PropType<string | null>,
    default: null,
  },
  animated: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped lang="scss">
$block: 'form-button';

.#{$block} {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  outline: none;
  border: none;
  cursor: pointer;
  user-select: none;
  font-family: inherit;
  position: relative;

  &:disabled {
    cursor: not-allowed;
  }

  &--style-type--black {
    background-color: color(mine-shaft);
    color: color(white-light);
    border-radius: 4px !important;
    transition:
      border-color 0.3s ease,
      background-color 0.3s ease;
    &:hover:not(:disabled) {
      background-color: #333 !important;
    }
  }

  &--theme {
    &--366 {
      @include fontBoldRegular;
      border-radius: 100px;

      &.#{$block} {
        &:disabled {
          background-color: color(grey-dark-silver);
          border-color: color(grey-dark-silver);
          color: color(white-light);
        }
        &--size--small {
          padding: 4px 24px;
        }
        &--size--medium {
          padding: 8px 24px;
        }
        &--size--large {
          padding: 12px 24px;
        }
        &--style-type--border {
          border-width: 2px;
        }
        &--style-type--secondary {
          background-color: transparent;
          border-color: color(grey-light-silver);
          border-style: solid;
          border-width: 1px;
          color: color(black-dark);
          transition:
            border-color 0.3s ease,
            background-color 0.3s ease;

          &:hover:not(:disabled) {
            border-color: color(grey-concrete);
            background-color: color(grey-concrete);
          }
        }
      }
      &.#{$block}--size--small.#{$block}--style-type--border {
        padding: 2px 22px;
      }
      &.#{$block}--size--medium.#{$block}--style-type--border {
        padding: 6px 22px;
      }
      &.#{$block}--size--large.#{$block}--style-type--border {
        padding: 10px 22px;
      }
    }
    &--gz {
      border-radius: 4px;

      &.#{$block} {
        &:disabled {
          background-color: color(grey-whisper);
          border-color: color(grey-whisper);
          color: color(grey-dim);
        }
        &--size--medium {
          @include fontMedCapture;
          min-width: 127px;
          min-height: 34px;
          padding: 4px 8px;
        }
        &--size--large {
          @include fontMedRegular;
          width: 100%;
          min-height: 48px;
          padding: 10px 20px;
        }
        &--size--small {
          @include fontMedRegular;
          width: 100%;
          padding: 8px 20px;
        }

        &--size--extra-small {
          @include fontMedRegular;
          width: 100%;
          padding: 8px 0;
        }
        &--style-type--border {
          border-width: 1px;
        }
        &--style-type--secondary {
          @include fontMedRegular;
          padding: 8px 24px;
          color: color(primary);
          background-color: color(blue-gray-fon);
          border-radius: 4px;
          transition: background-color 0.3s ease;

          @include hover {
            background-color: color(hover-blue);
          }
        }
      }
      &.#{$block}--size--small.#{$block}--style-type--border {
        padding-top: 7px;
        padding-bottom: 7px;
      }
    }
  }

  &--style-type {
    &--filled {
      background-color: color(primary);
      color: color(white-light);
      transition: background-color 0.3s ease;

      &:hover:not(:disabled) {
        background-color: color(primary-hover);
      }
    }
    &--border {
      background-color: transparent;
      border-color: color(primary);
      border-style: solid;
      color: color(primary);
      transition:
        border-color 0.3s ease,
        color 0.3s ease;

      &:hover:not(:disabled) {
        border-color: color(primary-hover);
        color: color(primary-hover);
      }
    }
  }

  &--block {
    width: 100%;
  }

  &--is-loading,
  &.#{$block}--is-loading {
    color: transparent;
    cursor: default;
    pointer-events: none;
  }

  &__loader {
    position: absolute;
    color: color(white-light);

    &--style-type--border {
      color: color(primary);
    }
    &--style-type--secondary {
      color: color(primary);
    }
  }

  &__light-ray {
    position: absolute;
    top: 0;
    left: -30px;
    width: 20px;
    height: 100%;
    background: rgba(255, 255, 255, 0.5);
    transform: skewX(-20deg);
    filter: blur(3px);
    pointer-events: none;
    animation: rayAnimation 2s infinite;
  }
}

@keyframes rayAnimation {
  0% {
    left: -30px;
    opacity: 0;
  }
  20% {
    opacity: 0.5;
  }
  80% {
    opacity: 0.5;
  }
  100% {
    left: calc(100% + 30px);
    opacity: 0;
  }
}
</style>
