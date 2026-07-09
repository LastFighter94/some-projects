<template>
  <div :class="b()" class="nodrag nopan nowheel">
    <uiIcon
      v-if="canClose"
      :class="b('close-icon')"
      name="cross"
      :size="24"
      @click="closeModal"
    />

    <div :class="b('scroll-wrp', { margin: canClose, absolute: isAbsoluteScroll })">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { ToolbarLayoutEvents } from './model.ts';

const { b } = useStyle('toolbar-layout');

const emit = defineEmits(Object.values(ToolbarLayoutEvents));

defineProps({
  canClose: {
    type: Boolean,
    default: false,
  },
  isAbsoluteScroll: {
    type: Boolean,
    default: false,
  },
});

function closeModal() {
  emit(ToolbarLayoutEvents.close);
}
</script>

<style scoped lang="scss">
.toolbar-layout {
  background-color: color('white');
  box-shadow: 0 0 16px 0 color('black', 0.07);
  border-radius: 8px;
  width: 280px;
  position: relative;
  z-index: 300;
  pointer-events: auto;
  box-sizing: border-box;

  &__close-icon {
    position: absolute;
    top: 10px;
    right: 10px;
    color: color(primary-black);
    transition: color 0.25s;
    z-index: 2;

    @include hover {
      cursor: pointer;
      color: color(secondary-gray-4);
    }
  }

  &__scroll-wrp {
    @include scrollbar;

    padding: 12px;
    max-height: 200px;

    &--margin {
      margin-top: 20px;
    }

    &--absolute {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      max-height: initial;
    }
  }
}
</style>
