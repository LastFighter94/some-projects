<template>
  <button v-if="isBtn" type="button" :class="b(true, { type })">
    <slot />
  </button>
  <NuxtLink v-else-if="data" :to="link" :class="b(true, { type })">
    {{ data.name }}
  </NuxtLink>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { ProductTagProp, ProductTagType } from './model.ts';
import { routerPath } from '@/router';

const { b } = useStyle('product-tag');
const props = defineProps({
  data: {
    type: Object as PropType<ProductTagProp | null>,
    default: () => null,
  },
  type: {
    type: String as PropType<ProductTagType>,
    validator: (val: ProductTagType) =>
      Object.values(ProductTagType).includes(val),
    default: ProductTagType.DEFAULT,
  },
  isBtn: {
    type: Boolean,
    default: false,
  },
});

const link = computed(() =>
  routerPath.categoryId({ id: props.data?.url || '' }),
);
</script>

<style scoped lang="scss">
$block: 'product-tag';

button.#{$block} {
  font-family: inherit;
  border: 0;
  outline: 0;
  cursor: pointer;
}

.#{$block} {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: 0.3s ease;

  &--type {
    &--default {
      @include fontCapture;
      background-color: #f0f3f6;
      color: color(primary);
      padding: 6px 12px;

      @include hover {
        background-color: color(primary);
        color: color(white-light);
      }

      @include tablet {
        @include fontRegular;
      }
    }

    &--filter {
      @include fontCapture;
      display: inline-block;
      background-color: color(grey-concrete);
      color: color(black-dark);
      padding: 6px 12px;
      border-radius: 4px;
      flex-shrink: 0;
      max-width: 225px;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;

      @include desktop {
        @include fontBoldCapture;
        background-color: color(grey-wild-sand);
        color: color(grey-dim);
        padding: 6px 16px;
        border-radius: 40px;
        max-width: 100%;

        @include hover {
          background-color: color(primary);
          color: color(white-light);
        }
      }
    }
  }
}

.#{$block}--theme--366 {
  &.#{$block} {
    &--type--default {
      border-radius: 44px;
    }
  }
}

.#{$block}--theme--gz {
  &.#{$block} {
    &--type--default {
      border-radius: 4px;
    }
  }
}
</style>
