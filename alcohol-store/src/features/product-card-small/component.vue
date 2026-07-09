<template>
  <div :class="b()">
    <div :class="b('image-block')">
      <img :class="b('image')" :src="image" alt="image" />
    </div>
    <div :class="b('description-block')">
      <slot name="content" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

defineProps<{
  image: string;
}>();

const { b } = useStyle('product-card-small');
</script>

<style scoped lang="scss">
$block: 'product-card-small';

.#{$block} {
  padding: 16px 20px;
  border-radius: 16px;
  background-color: color(light-grey);
  display: flex;
  gap: 16px;

  @include small-desktop {
    padding: 16px 24px;
  }

  &__image-block {
    background-color: color(white);
    min-width: 90px;
    max-height: 90px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;

    @include small-desktop {
      min-width: 84px;
      max-height: 84px;
    }
  }

  &__image {
    width: 78px;
    height: 78px;

    @include small-desktop {
      width: 74px;
      height: 74px;
    }
  }
}
</style>
