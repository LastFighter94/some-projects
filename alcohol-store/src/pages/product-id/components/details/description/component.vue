<template>
  <div :class="b()">
    <h1 :class="b('title')">Описание</h1>
    <p :class="b('text', { 'show-all': isVisible })">
      {{ productStore.getProductData?.pageInfo }}
    </p>
    <div :class="b('button')" @click="toggleVisible">
      {{ isVisible ? 'Скрыть' : 'Читать полностью' }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { useProductStore } from '~/entities/product/store.ts';

const productStore = useProductStore();
const isVisible = ref(false);

function toggleVisible() {
  isVisible.value = !isVisible.value;
}

const { b } = useStyle('product-details-description');
</script>

<style scoped lang="scss">
$block: 'product-details-description';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%;
    height: 116px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 6;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
    white-space: normal;

    @include tablet {
      font-size: 16px;
    }

    &--show-all {
      height: auto;
      -webkit-line-clamp: unset;
    }
  }

  &__button {
    margin-top: 14px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }
}
</style>
