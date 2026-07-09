<template>
  <div :class="b('stop-subscription-content-wrapper')">
    <BigNotesUiLogic
      title="Возникли сложности с девайсом?"
      description="Мы можем попробовать решить проблему без отмены подписки"
    >
      <template #media>
        <div :class="b('stop-subscription-empty-square')" />
      </template>

      <template #action>
        <UiButton
          :color="BtnColors.Primary"
          :name="rL.text.typeToSupport"
          @click="fnTypeToSupport"
        />
      </template>
    </BigNotesUiLogic>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BigNotesUiLogic } from '~/features/big-notes-ui-logic';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { rL } from '~/shared/locale/ru.ts';
import { fnTypeToSupport } from '~/shared/lib/glob-functions.ts';

const { b } = useStyle('stop-subscription-step-one-logic');

// const emit = defineEmits<{
//   (e: 'some-emit', value: number): void;
// }>();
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
  }
}
</style>
