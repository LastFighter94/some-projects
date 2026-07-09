<template>
  <div :class="b()">
    <div v-for="item in wineInfoData" :key="item.id" :class="b('wrapper')">
      <h1 :class="b('title')">{{ item.title }}</h1>
      <p :class="b('text')">{{ item.text }}</p>
      <div :class="b('rectangle')">
        <div :style="{ width: `${item.value}%` }" :class="b('hidden')" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { wineInfoData } from '~/pages/product-id/components/customer-reviews/wine-info-block/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('customer-reviews-wine-info');
</script>

<style scoped lang="scss">
$block: 'customer-reviews-wine-info';

.#{$block} {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background: color(light-grey);

  @include tablet {
    flex-direction: row;
    width: 100%;
    margin-top: 28px;
    padding: 24px;
    gap: 24px;
    align-items: center;
  }

  &__wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;

    @include tablet {
      gap: 6px;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__text {
    margin: 6px 0 10px 0;
    width: 100%;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
  }

  &__rectangle {
    position: relative;
    width: 100%;
    height: 4px;
    background-color: color(whisper-gray);
    border-radius: 2px;
  }

  &__hidden {
    position: absolute;
    height: 4px;
    background-color: color(amethyst-purple);
    border-radius: 2px;
  }
}
</style>
