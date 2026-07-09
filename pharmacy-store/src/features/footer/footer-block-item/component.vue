<template>
  <NuxtLink :class="b(true)" :to="link.href">
    {{ link.name }}
  </NuxtLink>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ILink } from '@/features/footer/footer-widget/model';

defineProps({
  link: {
    type: Object as PropType<ILink>,
    default: () => {},
  },
});

const { b } = useStyle('footer-block-item');
</script>

<style scoped lang="scss">
$block: 'footer-block-item';

.#{$block} {
  color: color(grey-dim);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  cursor: pointer;
  text-decoration: none;
}
.#{$block}--theme--366 {
  @include hover {
    color: color(secondary);
  }
  .#{$block} {
  }
}
.#{$block}--theme--gz {
  @include hover {
    color: #e84c04;
  }
  .#{$block} {
  }
}
</style>
