<template>
  <div :class="b()">
    <UiCheckbox />
    <div :class="b('card')">
      <div :class="b('image-container')">
        <img :class="b('image')" :src="imageUrl" alt="image" />
      </div>
      <div :class="b('info')">
        <p :class="b('name')">{{ productName }}</p>
        <p :class="b('text')">{{ productsCount }} товара</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiCheckbox } from '~/shared/ui/checkbox';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  productName: string;
  productsCount: string;
  imageUrl: string;
}>();

const { b } = useStyle('favorite-modal-card-item');
</script>

<style scoped lang="scss">
$block: 'favorite-modal-card-item';

.#{$block} {
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 16px;
  background-color: color(light-grey);
  padding: 10px 12px;

  @include small-desktop {
    padding: 12px;
  }

  &__card {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__image-container {
    width: 58px;
    height: 58px;
    padding: 4px 5px 6px 5px;
    border-radius: 8px;
    background-color: color(white);

    @include small-desktop {
      width: 48px;
      height: 48px;
    }
  }

  &__image {
    width: 100%;
    height: 100%;
  }

  &__name {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;
  }
}
</style>
