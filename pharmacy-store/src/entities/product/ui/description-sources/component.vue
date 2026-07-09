<template>
  <div :class="b(true, { variant })">
    <h3 :class="b('title')">Источники</h3>
    <div :class="b('info')">
      <template v-if="isDefaultTheme">
        <a
          href="https://grls.rosminzdrav.ru/Default.aspx"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('info-item', { active: true })"
        >
          1. Государственный реестр лекарственных средств;
        </a>
        <p :class="b('info-item')">
          2. Международная классификация болезней (МКБ-10);
        </p>
      </template>
      <template v-else-if="isGzTheme">
        <p :class="b('info-item')">
          1. Анатомо-терапевтическо-химическая классификация (ATX);
        </p>
        <a
          href="https://grls.rosminzdrav.ru/Default.aspx"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('info-item', { active: true })"
        >
          2. Государственный реестр лекарственных средств;
        </a>
      </template>
      <p :class="b('info-item')">
        3. Официальная {{ isDefaultTheme ? 'информация' : 'инструкция' }} от
        производителя.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';

type PageType = 'product' | 'osp';

defineProps({
  variant: {
    type: String as PropType<PageType>,
    validator: (val: PageType) => ['product', 'osp'].includes(val),
    default: 'product',
  },
});
const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();
const { b } = useStyle('product-description-sources');
</script>

<style scoped lang="scss">
$block: product-description-sources;

.#{$block} {
  &--variant--product &__info-item {
    @include fontRegular;
  }
  &--variant--osp &__info-item {
    @include fontCapture;
  }

  &__title {
    display: block;
  }

  &__info-item {
    color: #333;
  }

  &__info-item--active {
    text-decoration: none;
    transition: 0.3s ease;
  }
}

.#{$block}--theme--366 {
  &.#{$block}--variant--product {
    margin-top: 40px;

    .#{$block} {
      &__title {
        @include fontH2;
        color: color(mine-shaft);
        margin-bottom: 8px;
      }
    }
  }

  &.#{$block}--variant--osp {
    .#{$block} {
      &__title {
        @include fontBoldRegular;
        color: color(mine-shaft);
        margin-bottom: 8px;
      }

      &__info-item {
        @include fontCapture;
      }
    }
  }

  .#{$block} {
    &__info-item--active {
      color: color(raiden-blue);

      @include hover {
        color: color(secondary);
      }
    }
  }
}

.#{$block}--theme--gz {
  &.#{$block}--variant--product {
    margin-top: 32px;

    .#{$block} {
      &__title {
        @include fontBold18;
        line-height: 24px;
        color: color(mine-shaft);
        margin-bottom: 16px;
      }
    }
  }

  &.#{$block}--variant--osp {
    .#{$block} {
      &__title {
        @include fontMedRegular;
        color: color(mine-shaft);
        margin-bottom: 8px;

        @include tablet {
          margin-bottom: 12px;
        }
      }

      &__info-item {
        @include fontCapture;

        @include tablet {
          @include fontRegular;
        }
      }
    }
  }

  .#{$block} {
    &__info-item--active {
      color: color(primary);

      @include hover {
        color: color(orange-main);
      }
    }
  }
}
</style>
