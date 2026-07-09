<template>
  <div :class="b({ cardType })">
    <div
      :class="[
        b('body'),
        cardType === CardTypes.Usual && b('body', { breakWord: true }),
      ]"
    >
      {{ name }}
      <SvgIcon v-if="cardType === CardTypes.Usual" :name="'arrowRight'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { CardTypes } from '~/shared/ui/ui-button/button-card/model.ts';

defineProps({
  name: {
    type: String,
    default: 'Все категории',
  },
  cardType: {
    type: String as PropType<CardTypes>,
    default: CardTypes.Usual,
  },
});

const { b } = useStyle('button-card');
</script>

<style lang="scss" scoped>
$block: button-card;

.#{$block} {
  &--cardType--usual {
    display: flex;
    width: 116px;
    height: 180px;
    padding: 0 12px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    border-radius: 16px;

    @include tablet {
      width: 220px;
      height: 120px;
      padding: 0 43px;
    }
  }

  &__body {
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
    gap: 4px;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */

    @include tablet {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 4px;
    }

    &--breakWord {
      word-break: break-all;
    }
  }

  &--cardType--usual,
  &--cardType--small {
    background-color: color('ghost-lavender');
    color: color('amethyst-purple');

    @include hover {
      background-color: color('ice-moon');
    }
  }

  &--cardType--small {
    display: flex;
    width: 48px;
    height: 56px;
    padding: 19px 15.5px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    border-radius: 8px;
  }
}
</style>
