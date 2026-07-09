<template>
  <div :class="b()" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';

const props = defineProps({
  /**
   * Ширина
   */
  width: {
    type: String,
    default: undefined,
  },
  maxWidth: {
    type: String,
    default: undefined,
  },
  /**
   * Высота
   */
  height: {
    type: String,
    default: undefined,
  },
  marginTop: {
    type: String,
    default: undefined,
  },
});

const { b } = useStyle('ui-skeleton');

const style = computed(() => {
  const style: { [key: string]: string } = {};

  if (props.width) {
    style.width = props.width;
  }

  if (props.maxWidth) {
    style.maxWidth = props.maxWidth;
  }

  if (props.height) {
    style.height = props.height;
  }

  if (props.marginTop) {
    style.marginTop = props.marginTop;
  }

  return style;
});
</script>

<style scoped lang="scss">
.ui-skeleton {
  height: 100px;
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 25%,
    black 75%,
    transparent 100%
  );
  -webkit-mask-size: 200% 100%;
  mask-size: 200% 100%;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  -webkit-mask-position: 50% top;
  mask-position: 50% top;
  animation-name: wave;
  animation-duration: 1.5s;
  animation-iteration-count: infinite;
  background-color: color(low-grey);
  border-radius: 8px;

  @keyframes wave {
    0% {
      -webkit-mask-position: 50% top;
      mask-position: 50% top;
    }

    100% {
      -webkit-mask-position: -150% top;
      mask-position: -150% top;
    }
  }
}
</style>
