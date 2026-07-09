<template>
  <div :class="b(true)">
    <div :class="b('container', { active: isActive })" @click="handleClick">
      <div :class="b('image-container')">
        <img :src="imageUrl" alt="image" :class="b('image')" />
      </div>
      <div :class="b('text-container')">
        <div :class="b('text', { activeText: isActive })" v-html="text" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

defineProps<{
  imageUrl: string;
  text: string;
  isActive: boolean;
}>();

const emit = defineEmits<{
  (event: 'select-filter'): void;
}>();

function handleClick(): void {
  emit('select-filter');
}

const { b } = useStyle('effective-filter');
</script>

<style scoped lang="scss">
$block: 'effective-filter';

.#{$block} {
  &__container {
    border-radius: 25px;
    border: 1px solid color(silver-haze);
    padding: 10px 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    background-color: color(frosted-pearl);
    cursor: pointer;

    @include tablet {
      padding: 16px 30px 16px 15px;
      border-radius: 34px;
    }

    &--active {
      background: linear-gradient(
        90deg,
        rgba(255, 131, 0, 1) 0%,
        rgba(255, 195, 0, 1) 50%
      );
    }
  }

  &__text {
    @include fontCapture;
    color: color(black-dark);

    @include tablet {
      @include fontReg19;
      font-weight: 450;
    }

    &--activeText {
      color: color(white-light);
    }
  }
  &__image-container {
    max-height: 55px;

    @include tablet {
      width: 67px;
      max-height: 60px;
    }
  }

  &__image {
    width: 100%;
  }
}
</style>
