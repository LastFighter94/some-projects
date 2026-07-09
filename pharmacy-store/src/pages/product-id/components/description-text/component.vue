<template>
  <div v-if="attribute" :class="b(true)">
    <h3 :class="b(headerLevel)">
      {{ getAttrLabel() }}
    </h3>
    <NuxtLink
      v-if="attribute.link"
      :class="b('list-value-link')"
      :to="attribute.link"
    >
      <div :class="b('text')" v-html="attribute.value" />
    </NuxtLink>
    <div v-else :class="b('text')" v-html="attribute.value" />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style.ts';
import {
  ProductIdPageAttributeItem,
  ThemeAttrsLabels,
} from '@/entities/product';
import { THEME } from '@/shared/lib/theme';

const props = defineProps({
  attribute: {
    type: Object as PropType<ProductIdPageAttributeItem | null>,
    default: () => null,
  },
  headerLevel: {
    type: String as PropType<'h3' | 'h4'>,
    default: 'h4',
  },
});

const {
  public: { theme },
} = useRuntimeConfig();

function getAttrLabel() {
  if (props.attribute?.code) {
    return (
      ThemeAttrsLabels[theme as THEME][props.attribute.code] ||
      props.attribute.label
    );
  }
  return props.attribute?.label || '';
}

const { b } = useStyle('product-text');
</script>

<style scoped lang="scss">
$block: product-text;

.#{$block} {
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
    &__h3 {
      @include fontMedH3;
      display: block;
      margin: 8px 0;
    }

    &__h4 {
      @include fontBoldRegular;
      display: block;
      margin: 8px 0;
    }

    &__text {
      @include fontRegular;
      margin-bottom: 10px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__h3 {
      @include fontH2;
      display: block;
      margin: 24px 0;
    }

    &__h4 {
      @include fontBoldRegular;
      display: block;
    }

    &__text {
      @include fontRegular;
      margin-bottom: 24px;
    }
  }
}
</style>
