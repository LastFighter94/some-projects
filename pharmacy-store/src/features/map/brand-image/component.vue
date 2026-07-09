<template>
  <div :class="b(true)">
    <img :class="b('image')" :src="imageUrl" alt="gz-logo" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
});

const { b } = useStyle('map-brand-image');

const imageUrl = computed(() => {
  if (!props.name) {
    return '/map/gz/gz-logo.jpg';
  }

  if (props.name.startsWith('36,6') || props.name.startsWith('36.6')) {
    return '/map/gz/366-logo-mark.png';
  }

  if (props.name?.toLowerCase().startsWith('лекоптторг')) {
    return '/map/gz/lot-logo.jpg';
  }

  return '/map/gz/gz-logo.jpg';
});
</script>

<style scoped lang="scss">
$block: map-brand-image;

.#{$block} {
  &__image {
    width: 26px;
    height: 26px;
    display: block;
  }
}
</style>
