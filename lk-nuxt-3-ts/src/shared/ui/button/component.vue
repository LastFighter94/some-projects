<template>
  <button
    :class="b({ color })"
    type="button"
    :style="{
      '--width': props.width ?? '100%',
    }"
    :disabled="disabled"
  >
    <template v-if="isLoading">
      <UiSpinLoader />
    </template>
    <template v-else>
      <SvgIcon
        v-if="icon"
        :class="b('icon', { color })"
        :name="icon"
        :width="iconWidth && iconWidth"
        :height="iconHeight && iconHeight"
      />
      <span v-if="name">{{ name }}</span>
    </template>
  </button>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { BtnColors } from './model';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { UiSpinLoader } from '~/shared/ui/spin-loader';

const props = defineProps({
  name: {
    type: String,
    default: '',
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  width: {
    type: String,
    default: '',
  },
  iconWidth: {
    type: String,
    default: '',
  },
  iconHeight: {
    type: String,
    default: '',
  },
  color: {
    type: String as PropType<BtnColors>,
    default: BtnColors.Primary,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: String as PropType<keyof typeof SvgIcons>,
    default: undefined,
  },
});

const { b } = useStyle('ui-button');
</script>

<style lang="scss" scoped>
$block: ui-button;

.#{$block} {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  //flex-shrink: 0;
  min-width: 0;
  border-radius: 40px;
  border: none;
  -webkit-appearance: none;
  transition: background-color 0.25s;
  width: 100%;
  max-width: var(--width);
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
  letter-spacing: 0.12px;
  padding: 14px 32px;

  @include hover {
    cursor: pointer;
  }

  &__icon {
    &--primary {
      color: color(white);
    }
  }

  &--color--primary {
    background-color: color('bg-primary-default');
    color: color('base-color');

    @include hover {
      background-color: color('bg-secondary-default');
      color: color('white');
    }

    &:disabled {
      background-color: color('bg-primary-disabled');
      color: color('text-disabled');
    }
  }

  &--color--outline {
    background-color: color('white');
    border: 2px solid color('border-base-default');
    color: color('base-color');

    @include hover {
      background-color: color('bg-neutral-subtle');
    }

    &:disabled {
      background-color: color('white');
      color: color('text-disabled');
    }
  }

  &--color--secondary {
    background-color: color('base-color');
    border: 2px solid color('base-color');
    color: color('white');

    @include hover {
      background-color: color('base-color');
    }

    &:disabled {
      background-color: color('border-base-hover');
      border: 2px solid color('border-base-hover');
      color: color('white');
    }
  }

  &--color--noborder {
    background-color: color('white');
    border: none;
    color: color('base-color');
  }

  &--color--noborderandnocolor {
    background-color: inherit;
    border: none;
    color: color('base-color');
  }

  // для обрезки в две строки
  //> span {
  //display: -webkit-box;
  //-webkit-line-clamp: 2;
  //-webkit-box-orient: vertical;
  //
  //overflow: hidden;
  //text-overflow: ellipsis;
  //
  //white-space: normal;
  //word-break: break-word;
  //text-align: center;
  //}
}
</style>
