<template>
  <ul :class="b(true)">
    <li
      v-for="(attribute, i) in attributes"
      :key="attribute.label + i"
      :class="b('list-item')"
    >
      <span :class="b('list-wrap')">
        <span :class="b('list-label')">{{ attribute.label }}:</span>
        <span :class="b('list-line')" />
      </span>
      <NuxtLink
        v-if="attribute.link"
        :class="b('list-value-link')"
        :to="attribute.link"
      >
        <span :class="b('list-value')" v-html="attribute.value" />
      </NuxtLink>
      <span v-else :class="b('list-value')" v-html="attribute.value" />
    </li>

    <li v-if="barcodes.length" :class="b('list-item')">
      <span :class="b('list-wrap')">
        <span :class="b('list-label')">
          {{ $t('product.detailedPage.description.barcode') }}:
        </span>
        <span :class="b('list-line')" />
      </span>
      <span :class="b('list-value')">{{ barcodes.join(', ') }}</span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { PropType } from 'vue/dist/vue';
import { useStyle } from '@/shared/lib/style';
import { ProductIdPageAttributeItem } from '@/entities/product';

defineProps({
  attributes: {
    type: Object as PropType<ProductIdPageAttributeItem[] | null>,
    default: () => null,
  },
  barcodes: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
});

const { b } = useStyle('product-description-data-block');
</script>

<style scoped lang="scss">
$block: product-description-data-block;

.#{$block} {
  list-style: none;
  padding: 0;
  margin: 0;

  &__list-item {
    display: grid;
    margin-bottom: 16px;
  }

  &__list-wrap {
    display: flex;
    color: color(grey-dim);
  }

  &__list-value {
    word-break: break-word;
  }

  &__list-value-link {
    color: color('primary');
    text-decoration: none;

    @include hover {
      color: color('secondary');
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__list-item {
      grid-template-columns: repeat(2, 1fr);
      column-gap: 16px;

      @include small-tablet {
        grid-template-columns: 200px 1fr;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__list-item {
      grid-template-columns: repeat(2, 1fr);
      column-gap: 16px;

      @include small-tablet {
        align-items: center;
        column-gap: 0;
      }
    }

    &__list-label {
      flex-shrink: 1;

      @include small-tablet {
        flex-shrink: 0;
      }
    }

    &__list-line {
      display: none;
      width: 100%;
      margin: 0 8px;
      border-bottom: 1px dotted color(mine-shaft, 0.5);

      @include small-tablet {
        display: block;
      }
    }

    &__list-wrap {
      height: 100%;
      align-items: flex-end;
    }
  }
}
</style>
