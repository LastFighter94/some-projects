<template>
  <div :class="b()">
    <p :class="b('title')">Способ приготовления</p>
    <div :class="b('list')">
      <div
        v-for="(item, index) in instructionData"
        :key="item.id"
        :class="b('list-item')"
      >
        <p :class="b('text')">{{ index + 1 }}.</p>
        <p :class="b('text')">{{ item.text }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { instructionData } from '~/pages/article/drink-page/components/Instructions/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('drink-page-instruction');
</script>

<style scoped lang="scss">
$block: 'drink-page-instruction';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__list {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;

    @include small-desktop {
      margin-top: 24px;
      gap: 8px;
    }
  }

  &__list-item {
    display: flex;
    gap: 2px;
  }

  &__text {
    color: color(graphite);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }
}
</style>
