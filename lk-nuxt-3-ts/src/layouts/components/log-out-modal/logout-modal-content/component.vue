<template>
  <div :class="b('wrapper')">
    <BigNotesUiLogic
      title="Выйти из аккаунта?"
      description="Вы сможете войти снова, используя номер телефона"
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

const { b } = useStyle('logout-content-logic');
</script>

<style scoped lang="scss">
$block: 'logout-content-logic';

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
