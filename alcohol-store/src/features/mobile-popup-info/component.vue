<template>
  <div :class="b('mobile-popup-overlay')">
    <div :class="b('mobile-popup-header')">
      <slot name="content" />
      <SvgIcon :name="'remove'" :class="b('remove-icon')" @click="onClose" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const emits = defineEmits(['close']);

function onClose() {
  // eslint-disable-next-line no-console
  console.log('test');
  emits('close');
}

const { b } = useStyle('mobile-popup-info-block');
</script>

<style scoped lang="scss">
$block: 'mobile-popup-info-block';

.#{$block} {
  &__mobile-popup-overlay {
    position: fixed;
    background: rgba(0, 0, 0, 0.35);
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

    @include tablet {
      display: none;
    }
  }

  &__mobile-popup-header {
    display: flex;
    padding: 20px 20px 16px 20px;
    width: 100%;
    border-radius: 24px 24px 0 0;
    background: color('white');
  }

  &__remove-icon {
    position: absolute;
    right: 20px;
  }
}
</style>
