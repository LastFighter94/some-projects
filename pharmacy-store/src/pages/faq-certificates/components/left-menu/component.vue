<template>
  <div :class="b()">
    <div :class="b('item')">
      <p>Подарочные сертификаты</p>
    </div>
    <div :class="b('item')">
      <p>Полные правила</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('questions-and-answers');
</script>

<style scoped lang="scss">
$block: 'questions-and-answers';

.#{$block} {
  border-right: 1px solid color(grey-whisper);
  height: max-content;
  margin-bottom: 40px;

  @include tablet {
    margin-bottom: 0;
  }

  &__item {
    @include fontBoldH4;
    padding: 25px 80px 25px 100px;
    border-bottom: 1px solid color(grey-whisper);

    @include small-desktop {
      font-size: 17px;
      font-weight: 700;
    }

    @include hover {
      border: 1px solid color(primary);
      color: color(secondary);
    }
  }
}
</style>
