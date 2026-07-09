<template>
  <UiChip
    v-if="type === ProductChipType.RECIPE && isDefaultTheme"
    :class="b({ type }, true)"
  >
    <UiIcon
      :name="IconName.PRESCRIPTION"
      :class="b('icon')"
      width="18"
      height="18"
    />
    {{ $t(`ui.chip.${type}`) }}
  </UiChip>
  <template v-else-if="data">
    <ModalTooltip v-if="data.hint" :text="data.hint">
      <NuxtLink v-if="data.link" :to="data.link" :class="b('link')">
        <CustomChip :data="data" />
      </NuxtLink>
      <CustomChip v-else :data="data" />
    </ModalTooltip>
    <NuxtLink v-else-if="data?.link" :to="data.link" :class="b('link')">
      <CustomChip :data="data" />
    </NuxtLink>
    <div v-else-if="data?.percent" :class="b('percent')">
      {{ data.percent }}%
    </div>
    <CustomChip v-else :data="data" />
  </template>
  <UiChip
    v-else
    :class="b({ type }, true)"
    :label="label || $t(`ui.chip.${type}`)"
  />
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { ProductChipType } from './model';
import { UiChip } from '@/shared/ui/chip';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { LabelDto } from '@/entities/product';
import CustomChip from './components/custom-chip.vue';
import { ModalTooltip } from '@/shared/ui/modal/tooltip';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('product-chip');

defineProps({
  type: {
    type: String as PropType<ProductChipType>,
    validator: (val: ProductChipType) =>
      Object.values(ProductChipType).includes(val),
    default: ProductChipType.RECOMMEND,
  },
  label: {
    type: String,
    default: '',
  },
  data: {
    type: Object as PropType<LabelDto | null>,
    default: () => null,
  },
});
</script>

<style scoped lang="scss">
$block: 'product-chip';

.#{$block} {
  &__link {
    line-height: 1;
  }

  &__percent {
    padding: 2px 4px;
    background: color(primary);
    color: color(white-light);
    border-radius: 4px;
    @include fontBoldSmall;
  }
}

.#{$block} {
  &--theme {
    &--366 {
      @include fontBoldSmall;

      &.#{$block}--type--is-favorite {
        background-color: color(green-txt);
        color: color(white-light);
      }
      &.#{$block}--type--not-favorite {
        background-color: color(shamrock, 0.15);
        color: color(shamrock);
      }
      &.#{$block}--type--primary-outline {
        background-color: color(white-light);
        color: color(raiden-blue);
        border: 2px solid color(raiden-blue);
        border-radius: 54px;
        font-weight: 400;
        min-height: 32px;
        padding: 6px 12px;
      }
      &.#{$block}--type--grey-outline {
        padding: 6px 12px;
        border-radius: 44px;
        background-color: #f0f3f6;
        color: color(raiden-blue);
        font-weight: 400;
        height: 36px;
      }
      &.#{$block}--type--outline {
        background-color: color(white-light);
        color: color(mine-shaft);
        border: 0.5px solid color(grey-dark-silver);
        padding: 6px 12px;
        font-weight: 400;
        border-radius: 54px;
        line-height: 20px;
        min-height: 32px;
      }
      &.#{$block}--type--recipe {
        gap: 1px;
        padding: 2px 4px;
        font-weight: 400;
        background-color: #fdd0e4;
        color: color(mine-shaft);

        @include small-desktop {
          padding: 2px 8px 2px 1px;
        }

        .#{$block}__icon {
          display: none;

          @include small-desktop {
            display: block;
          }
        }
      }
      &.#{$block}--type--delivery-by-recipe {
        background-color: color(primary);
        color: color(white-light);
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
        text-overflow: ellipsis;
        overflow: hidden;
        padding-top: 2px;

        @include tablet {
          padding-top: 0;
          display: inline-flex;
        }
      }
      &.#{$block}--type--no-home-delivery {
        background-color: color(orange-txt);
        color: color(white-light);
      }
      &.#{$block}--type--discount {
        @include fontBoldSmall;
        background-color: color(secondary);
        color: color(white-light);
        padding: 0 4px;
        height: auto;
        border-radius: 50px;
      }
    }
    &--gz {
      @include fontCapture;

      &.#{$block}--type--is-favorite {
        background-color: color(pink-main);
        color: color(white-light);
      }
      &.#{$block}--type--not-favorite {
        background-color: color(pink-main, 0.15);
        color: color(pink-main);
      }
      &.#{$block}--type--recipe {
        font-weight: 700;
        background-color: #ffe68f;
        color: color(mine-shaft);
      }
      &.#{$block}--type--delivery-by-recipe {
        background-color: color(orange-txt);
        color: color(white-light);
      }
      &.#{$block}--type--no-home-delivery {
        background-color: color(grey-dim);
        color: color(white-light);
      }
      &.#{$block}--type--discount {
        @include fontMedSmall;
        background-color: color(primary);
        color: color(white-light);
        padding: 2px 4px;
        height: auto;
        border-radius: 2px;
        white-space: nowrap;
      }
      &.#{$block}--type--primary-outline {
        background-color: color(white-light);
        color: color(shamrock);
        border: 1px solid color(shamrock);
        padding: 4px 10px;
        min-height: 28px;
        font-weight: 500;
      }
      &.#{$block}--type--grey-outline {
        padding: 6px 12px;
        border-radius: 4px;
        background-color: color(blue-gray-fon);
        color: color(primary);
        font-weight: 400;
        height: 36px;
      }
      &.#{$block}--type--outline {
        background-color: color(white-light);
        color: color(mine-shaft);
        border: 1px solid color(grey-concrete);
        padding: 4px 10px;
        min-height: 28px;
      }
    }
  }
  &--type {
    &--recommend,
    &--home-delivery {
      background-color: color(primary);
      color: color(white-light);
    }
  }
}
</style>
