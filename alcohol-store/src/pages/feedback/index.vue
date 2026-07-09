<template>
  <div :class="b('feedback')">
    <FeedbackWidget />
  </div>
</template>

<script setup lang="ts">
import { FeedbackWidget } from '~/pages/feedback/components/feedback-widget';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('feedback-widget');
</script>

<style scoped lang="scss">
$block: 'feedback-widget';

.#{$block} {
}
</style>
