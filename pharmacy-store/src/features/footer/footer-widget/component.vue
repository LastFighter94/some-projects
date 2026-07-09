<template>
  <footer :class="b()">
    <UiContainer>
      <FooterWidgetContent />
    </UiContainer>
  </footer>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { FooterWidgetContent } from '@/features/footer/footer-widget-content';
import { UiContainer } from '@/shared/ui/blocks/container';

const { b } = useStyle('footer-widget');
</script>

<style scoped lang="scss">
$block: 'footer-widget';

.#{$block} {
}
.#{$block}--theme--366 {
  .#{$block} {
  }
}
.#{$block}--theme--gz {
  .#{$block} {
  }
}
</style>
