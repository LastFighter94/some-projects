<template>
  <div>
    <div>
      <img :src="image" alt="" :class="b('img')" loading="lazy" />
      <p :class="b('title')">
        {{ title }}
      </p>
    </div>

    <div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

defineProps({
  image: {
    type: String,
    default: '',
  },

  title: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('promos-bonus-item');
</script>

<style scoped lang="scss">
$block: 'promos-bonus-item';

.#{$block} {
  &__img {
    width: 100%;
    margin-bottom: 25px;

    @include desktop {
      margin-bottom: 43px;
    }
  }

  &__title {
    @include fontMedH3Little;

    @include tablet {
      @include fontMedH2();
    }

    @include desktop {
      @include fontMed34;
    }
  }
}
</style>
