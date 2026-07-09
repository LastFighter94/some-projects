<template>
  <div :class="b()">
    <div :class="b('body')">
      <LogOutModalContent />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { LogOutModalContent } from '~/layouts/components/log-out-modal/logout-modal-content';

const { b } = useStyle('modal-content-logout-modal');
</script>

<style scoped lang="scss">
$block: 'modal-content-logout-modal';

.#{$block} {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__body {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
</style>
