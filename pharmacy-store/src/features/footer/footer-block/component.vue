<template>
  <div :class="b(true)">
    <h2 :class="b('title')">{{ items.title }}</h2>
    <FooterBlockItem
      v-for="(link, index) in items.links"
      :key="index"
      :link="link"
    />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FooterBlockItem } from '@/features/footer/footer-block-item';
import { IFooterBlockItem } from '../footer-widget/model';

defineProps({
  items: {
    type: Object as PropType<IFooterBlockItem>,
    default: () => {},
  },
});

const { b } = useStyle('footer-block');
</script>

<style scoped lang="scss">
$block: 'footer-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      color: color(raiden-blue);
      font-size: 15px;
      font-weight: 700;
      line-height: 27px;
    }
  }
}
.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;
    }
  }
}
</style>
