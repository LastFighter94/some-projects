<template>
  <div :class="b(true)">
    <UiIcon
      v-if="isDefaultTheme"
      width="24"
      height="24"
      :name="IconName.PROMOTION"
    />
    <div :class="b('text')">
      <span v-if="isGzTheme" :class="b('text-green')">
        {{ $t('product.detailedPage.promo') }}!
      </span>
      <span v-html="promo.value" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { ProductIdPageAttributeItem } from '@/entities/product';

defineProps({
  promo: {
    type: Object as PropType<ProductIdPageAttributeItem>,
    default: () => null,
  },
});

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const { b } = useStyle('product-promotion');
</script>

<style scoped lang="scss">
$block: 'product-promotion';

.#{$block} {
  display: flex;
  border-radius: 8px;

  &__text {
    font-size: 14px;
    font-style: normal;
    line-height: 20px;
  }

  &__text-green {
    color: color(primary);
  }
}
.#{$block}--theme--gz {
  background-color: color(blue-gray-fon);
  padding: 8px 12px;

  .#{$block} {
    &__text {
      font-weight: 500;
    }
  }
}
.#{$block}--theme--366 {
  display: none;

  @include small-tablet {
    display: flex;
    background-color: #ecf4fa;
    padding: 8px 12px 8px 8px;
    column-gap: 6px;
  }

  .#{$block} {
    &__text {
      font-weight: 400;
    }
  }
}
</style>
