<template>
  <div :class="b()">
    <div v-if="title" :class="b('title')">{{ title }}</div>
    <div :class="b('list')">
      <div>
        {{ listInOrder }}
      </div>
      <div>{{ lastValue }}</div>
    </div>
    <div :class="b('footer')">
      <div v-if="deliveryType" :class="b('footer-item', { color: 'dark' })">
        {{ $t(deliveryType) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import {
  ProductCardBodyProps,
  ProductCardDefaultThemeGzProps,
  ProductCardDefaultProps,
} from '../../model.ts';

const { b } = useStyle('product-card-body');

const props = defineProps<
  Omit<ProductCardBodyProps, 'chips' | 'showList'> &
    Pick<ProductCardDefaultProps, 'list'> &
    Pick<ProductCardDefaultThemeGzProps, 'deliveryType'>
>();
const listInOrder = computed(() =>
  props.list
    .slice(0, -1)
    .map((item) => item.value)
    .join(', '),
);
const lastValue = computed(() =>
  props.list.length ? props.list[props.list.length - 1].value : '',
);
</script>

<style scoped lang="scss">
$block: 'product-card-body';

.#{$block} {
  @include fontCapture;

  &__title {
    @include fontMedCapture;
    margin-bottom: 4px;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 12px;
    color: color(grey-dim);
  }
  &__footer {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 0;
    border-top: 1px solid color(grey-whisper);
    border-bottom: 1px solid color(grey-whisper);
  }
  &__footer-item {
    position: relative;
    color: color(primary);
    padding-left: 8px;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      margin: auto;
      width: 3px;
      height: 3px;
      border-radius: 50%;
    }

    &--color--dark {
      color: color(mine-shaft);

      &::before {
        background-color: color(mine-shaft);
      }
    }

    &--color--primary {
      color: color(primary);
      cursor: pointer;

      &::before {
        background-color: color(primary);
      }
    }

    @include hover {
      &.#{$block}__footer-item--color--primary {
        color: color(orange-txt);

        &::before {
          background-color: color(orange-txt);
        }
      }
    }
  }
}
</style>
