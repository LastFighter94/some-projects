<template>
  <div :class="b('stop-subscription-content-wrapper')">
    <BigNotesUiLogic
      title="Можем предложить другие варианты работы"
      description="Поможем подобрать подходящую работу без потери дохода"
    >
      <template #media>
        <div :class="b('stop-subscription-empty-square')" />
      </template>

      <template #action>
        <UiButton :color="BtnColors.Primary" name="Найти работу" />
      </template>
    </BigNotesUiLogic>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BigNotesUiLogic } from '~/features/big-notes-ui-logic';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';

const { b } = useStyle('stop-subscription-step-five-logic');
</script>

<style scoped lang="scss">
$block: 'stop-subscription-step-five-logic';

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
  }

  &__action-block {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 300px;
  }

  &__svg-copy-color {
    color: color('bg-base');
  }

  &__promo-code {
    display: flex;
    justify-content: space-between;
    background-color: color('bg-base');
    padding: 4px 20px;
    gap: 8px;
    border-radius: 20px;
    align-items: center;
  }

  &__promo-code-left-side {
    display: flex;
    flex-direction: column;
  }

  &__promo-label {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('base-secondary');
  }

  &__promo-text {
    color: color('base-color');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.12px;
  }
}
</style>
