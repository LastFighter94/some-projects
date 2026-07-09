<template>
  <div :class="b(true)">
    <div v-for="(block, index) in club6Rules" :key="index" :class="b('block')">
      <p :class="b('title', { 'is-link': block.isTitleLink })">
        {{ block.title }}
      </p>

      <div>
        <p v-for="(text, ind) in block.description" :key="ind">
          {{ text }}
        </p>
      </div>
    </div>
    <p :class="b('download-pdf')">
      Договор об участии в программе лояльности (смотреть/скачать, PDF)
    </p>
  </div>
</template>

<script setup lang="ts">
import { club6Rules } from '@/pages/club-6/components/blocks/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('blocks');
</script>

<style scoped lang="scss">
$block: 'blocks';

.#{$block} {
  &__title {
    margin-bottom: 10px;
    @include fontBoldH5;

    &--is-link {
      color: color(primary);

      @include hover {
        color: color(secondary);
      }
    }
  }

  &__block {
    @include fontCapture(19px);
    margin-bottom: 20px;

    @include small-desktop {
      @include fontRegular;
    }
  }

  &__download-pdf {
    @include fontBoldH5;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }
}
</style>
