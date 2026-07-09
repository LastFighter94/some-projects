<template>
  <div :class="b('wrapper')">
    <BigNotesUiLogic
      :title="`Невозможно удалить ${cardAction ? 'карту' : 'аккаунт'}`"
      :description="
        cardAction
          ? 'Эта карта используется для оплаты активной подписки. В аккаунте должна быть хотя бы одна платёжная карта?'
          : 'У вас есть активная подписка или задолженность. Удаление аккаунта будет доступно после завершения всех обязательств'
      "
    >
      <template #media>
        <div :class="b('empty-square')" />
      </template>
    </BigNotesUiLogic>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BigNotesUiLogic } from '~/features/big-notes-ui-logic';

defineProps<{
  cardAction: boolean;
}>();

const { b } = useStyle('impossible-action-content-logic');
</script>

<style scoped lang="scss">
$block: 'impossible-action-content-logic';

.#{$block} {
  &__wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  &__empty-square {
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
