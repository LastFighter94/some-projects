<template>
  <div :class="b()">
    <FaqDesktopContent />

    <FaqMobileContent />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { FaqDesktopContent } from '~/pages/faq/components/desktop';
import { FaqMobileContent } from '~/pages/faq/components/mobile';

const { b } = useStyle('faq-page');
</script>

<style scoped lang="scss">
$block: 'faq-page';

.#{$block} {
}
</style>
