<template>
  <div :class="b()">
    <img :src="nothingFound" alt="Ничего не найдено" :class="b('image-map')" />

    <div>
      <p>Магазины не найдены.</p>
      <p>Попробуйте изменить запрос.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import nothingFound from '~/assets/images/nothingFound.png';

const { b } = useStyle('nothing-found');
</script>

<style scoped lang="scss">
$block: 'nothing-found';

.#{$block} {
  font-family: Manrope, serif;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  justify-content: center;
  gap: 12px;

  @include tablet {
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%;
  }
}
</style>
