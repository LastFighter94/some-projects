<template>
  <div :class="b()">
    <div :class="b('body')">
      <ImpossibleActionModalContent :card-action="cardAction" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ImpossibleActionModalContent } from '~/pages/profile/components/impossible-action-modal/impossible-action-modal-content';

defineProps<{
  cardAction: boolean;
}>();

const { b } = useStyle('modal-content-impossible-action-modal');
</script>

<style scoped lang="scss">
$block: 'modal-content-impossible-action-modal';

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
