<template>
  <div :class="b('stop-subscription-content-wrapper')">
    <BigNotesUiLogic
      title="Остановить подписку?"
      description="После остановки подписки нужно будет вернуть девайс"
    >
      <template #media>
        <div :class="b('stop-subscription-empty-square')" />
      </template>
    </BigNotesUiLogic>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BigNotesUiLogic } from '~/features/big-notes-ui-logic';

const { b } = useStyle('stop-subscription-step-one-logic');
</script>

<style scoped lang="scss">
$block: 'stop-subscription-step-one-logic';

.#{$block} {
  &__stop-subscription-content-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  &__stop-subscription-empty-square {
    background-color: color('bg-neutral-muted');
    display: block;
    border-radius: 24px;
    height: 240px;
    width: 240px;

    @include tablet {
      height: 380px;
      width: 380px;
    }
  }
}
</style>
