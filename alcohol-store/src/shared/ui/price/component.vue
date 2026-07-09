<template>
  <div :class="[b(true), `ui-price--${variant}`]">
    <p v-if="hasCountFromTo" :class="b('text-count-from-to')">
      {{ displayCountFromTo }}
    </p>
    <p v-if="hasPrice" :class="b('text-price')">
      {{ displayPrice }}
    </p>
    <p v-if="hasCount" :class="b('text-count')">
      {{ count }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import type { PriceProps, PriceVariant } from '~/shared/ui/price';

const props = withDefaults(defineProps<PriceProps>(), {
  variant: 'default' as PriceVariant,
});

const hasCountFromTo = computed(() => props.countFrom && props.countTo);
const hasPrice = computed(() => props.price);
const hasCount = computed(() => props.count);

const displayCountFromTo = computed(() =>
  hasCountFromTo.value ? `${props.countFrom} из ${props.countTo} шт` : '',
);

const displayPrice = computed(() => (hasPrice.value ? `${props.price} ₽` : ''));

const { b } = useStyle('ui-price');
</script>

<style scoped lang="scss">
$block: 'ui-price';

.#{$block} {
  display: flex;
  gap: 8px;

  &__text-count-from-to,
  &__text-price {
    padding: 11px 14px;
    @include tablet {
      padding: 8px 12px;
    }
  }

  &--default {
    font-size: 14px;
    font-weight: 600;
    color: color(white);
    background-color: color(amethyst-purple);
    border-radius: 40px;
    width: max-content;
    cursor: pointer;
    transition: background-color 0.2s;

    @include tablet {
      font-size: 16px;
    }

    &:hover {
      background-color: color(bluebell);
    }
  }

  &--outline {
    font-size: 14px;
    font-weight: 600;
    border-radius: 40px;
    width: max-content;
    cursor: pointer;
    background-color: color(white);
    color: color(amethyst-purple);
    outline: 1px solid color(amethyst-purple);

    @include tablet {
      font-size: 16px;
    }
  }

  &__text-count {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;

    @include tablet {
      width: 50px;
      height: 50px;
    }
  }
}
</style>
