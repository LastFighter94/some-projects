<template>
  <div :class="b()">
    <UiContainer>
      <AboutUsWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { UiContainer } from '~/shared/ui/blocks/container';
import { AboutUsWidget } from '~/pages/about-us/components/widget';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us');
</script>

<style scoped lang="scss">
$block: 'about-us';
.#{$block} {
}
</style>
