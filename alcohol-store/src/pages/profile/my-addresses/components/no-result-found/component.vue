<template>
  <div :class="b()">
    <img :src="NoFoundResult" :class="b('image')" alt="image" />
    <p :class="b('text')">Магазины не найдены.</p>
    <p :class="b('text')">Попробуйте изменить запрос.</p>
  </div>
</template>

<script setup lang="ts">
import NoFoundResult from '~/assets/images/no-found-result.png';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('no-found-result');
</script>

<style scoped lang="scss">
$block: 'no-found-result';

.#{$block} {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @include small-desktop {
    max-height: 445px;
  }

  &__image {
    max-width: 145px;
    max-height: 145px;
    @include small-desktop {
      max-width: 230px;
      max-height: 230px;
      margin-bottom: 8px;
    }
  }

  &__text {
    color: color(dark-violet);
    text-align: center;
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }
}
</style>
