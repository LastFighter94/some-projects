<template>
  <UiContainer>
    <div :class="b('content')">
      <MobileAppDownloadApp />
      <MobileAppAdvantages />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { MobileAppAdvantages } from '@/pages/mobile-app/components/gz/advantages';
import { MobileAppDownloadApp } from '@/pages/mobile-app/components/gz/download-app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('mobile-app-gz');
</script>

<style scoped lang="scss">
$block: 'mobile-app-gz';

.#{$block} {
  overflow: hidden;

  &__content {
    max-width: 1130px;
    margin: 0 auto;
  }
}
</style>
