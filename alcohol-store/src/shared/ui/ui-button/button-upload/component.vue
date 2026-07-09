<template>
  <div :class="b(true, { size, uploadState })">
    <SvgIcon :name="uploadState" />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import {
  ButtonUploadSizes,
  ButtonUploadSvgByState,
} from '~/shared/ui/ui-button/button-upload/model.ts';

defineProps({
  size: {
    type: String as PropType<ButtonUploadSizes>,
    default: ButtonUploadSizes.Large,
  },
  uploadState: {
    type: String as PropType<ButtonUploadSvgByState>,
    default: ButtonUploadSvgByState.Upload,
  },
});

const { b } = useStyle('button-upload');
</script>

<style lang="scss" scoped>
$block: button-upload;

.#{$block} {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  border-radius: 16px;
  border: 1px dashed color('amethyst-purple');
  background-color: color('soft-violet');
  color: color('amethyst-purple');

  &--size--large {
    width: 107px;
    height: 106px;
    padding: 16px 24px;
  }

  &--size--medium {
    width: 100px;
    height: 100px;
    padding: 8px 12px;
  }

  &--size--small {
    width: 53.5px;
    height: 53px;
    padding: 8px 12px;
  }

  @include hover {
    border: 1px dashed color('bluebell');
    color: color('bluebell');
    background-color: color('soft-violet');
  }

  &--uploadState--delete {
    background-color: color('amethyst-purple', 0.5);
    color: color('white');
    border: 0;

    @include hover {
      background-color: color('amethyst-purple', 0.5);
      color: color('white');
      border: 0;
    }
  }
}
</style>
