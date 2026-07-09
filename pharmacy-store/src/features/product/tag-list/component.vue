<template>
  <div :class="b(true, { type })">
    <ProductTag
      v-for="(item, i) in list"
      :key="item.name + i"
      :data="item"
      :type="type"
      :class="!showAll && i > limit - 1 ? 'hidden' : ''"
    />
    <ProductTag
      v-if="!showAll && list.length > limit"
      is-btn
      :type="type"
      :class="b('all', { type })"
      @click="showAll = !showAll"
    >
      <UiIcon
        v-if="type === ProductTagType.DEFAULT"
        :name="IconName.PLUS"
        width="24"
        height="24"
        :class="b('icon')"
      />
      <span>{{ $t('tag.showAll') }}</span>
    </ProductTag>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import {
  ProductTag,
  ProductTagProp,
  ProductTagType,
} from '@/features/product/tag';
import { IconName, UiIcon } from '@/shared/ui/icon';

const { b } = useStyle('product-tag-list');
defineProps({
  list: {
    type: Array as PropType<ProductTagProp[]>,
    default: () => [],
  },
  limit: {
    type: Number,
    default: 5,
  },
  type: {
    type: String as PropType<ProductTagType>,
    validator: (val: ProductTagType) =>
      Object.values(ProductTagType).includes(val),
    default: ProductTagType.DEFAULT,
  },
});
const showAll = ref(false);
</script>

<style scoped lang="scss">
$block: 'product-tag-list';

.hidden {
  display: none;
}

.#{$block} {
  display: flex;
  align-items: center;
  flex-flow: row wrap;
  gap: 8px;

  &--type--filter {
    flex-flow: row nowrap;
    overflow-x: auto;
    gap: 12px;

    .hidden {
      display: inline-block;
    }

    @include desktop {
      gap: 8px;
      flex-flow: row wrap;

      .hidden {
        display: none;
      }
    }
  }

  &__all {
    gap: 4px;

    &--type--default {
      padding: 6px 12px 6px 8px;
    }
    &--type--filter {
      display: none;
      color: color(primary);

      @include desktop {
        display: inline-flex;
      }
    }
  }
}
.#{$block}--theme--366 {
  .#{$block} {
    &__icon {
      width: 20px !important;
      height: 20px !important;

      @include tablet {
        width: 24px !important;
        height: 24px !important;
      }
    }
  }
}
.#{$block}--theme--gz {
  .#{$block} {
    &__icon {
      width: 22px !important;
      height: 22px !important;

      @include tablet {
        width: 24px !important;
        height: 24px !important;
      }
    }
  }
}
</style>
