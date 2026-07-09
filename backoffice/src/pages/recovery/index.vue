<template>
  <div :class="b()">
    <featureRecoveryForm :class="b('form')" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { featureRecoveryForm } from '@/features/base/recovery-form';

const { b } = useStyle('recovery-page');
</script>

<style scoped lang="scss">
.recovery-page {
  display: block;
}
</style>
