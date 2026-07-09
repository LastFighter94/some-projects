<template>
  <div :class="b(true)">
    <UiAccordion no-collapse-on-desktop :class="b('accordion')">
      <template #header>
        {{ cityStore.formTitleWithCity('Доставка', true, 'по') }}
      </template>
      <div :class="b('wrapper')">
        <div :class="b('wrapper-item')">
          <p :class="b('wrapper-item-desc')">Стоимость доставки</p>
          <p :class="b('wrapper-item-value')">от 225 ₽</p>
        </div>
        <div :class="b('wrapper-item')">
          <p :class="b('wrapper-item-desc')">
            Стоимость и срок доставки в аптеку
          </p>
          <p :class="b('wrapper-item-value')">Бесплатно</p>
        </div>
        <p :class="b('delivery-terms')">Все условия доставки</p>
      </div>
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { useCityStore } from '@/entities/city/store.ts';
import { isPseudoMobile } from '@/shared/lib/browser';

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const { b } = useStyle('product-description-delivery');

const cityStore = useCityStore();
</script>

<style scoped lang="scss">
$block: product-description-delivery;

.#{$block} {
  :deep(.#{$block}__accordion) {
    max-width: 100% !important;
  }

  :deep(.ui-accordion__header) {
    @include tablet {
      padding: 0 0 8px 0 !important;
    }
  }

  &__wrapper {
    max-width: 700px;
  }

  &__wrapper-item-desc {
    color: color(mine-shaft);
    width: 50%;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;

    @include small-desktop {
      white-space: inherit;
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
    }
  }
}

.#{$block}--theme--366 {
  margin: 40px 0 0 16px;

  @include tablet {
    margin: 40px 0 0 0;
  }
  .#{$block} {
    &__wrapper-item {
      display: flex;
      flex-direction: column;
      align-self: stretch;
      padding: 8px 0;
      border-bottom: 1px solid color(grey-whisper);

      @include small-desktop {
        flex-direction: row;
        gap: 10px;
        align-items: center;
        padding: 10px 8px;
      }
    }

    &__wrapper-item-value {
      color: color(mine-shaft);
      font-size: 14px;
      font-style: normal;
      font-weight: 700;
      line-height: 20px;
      letter-spacing: 0.2px;
    }

    &__delivery-terms {
      color: color(raiden-blue);
      font-size: 16px;
      line-height: 24px;
      padding: 8px 0;
      @include small-desktop {
        flex-direction: row;
        align-items: center;
        gap: 10px;
        padding: 10px 8px;
      }
    }
  }
}

.#{$block}--theme--gz {
  :deep(.#{$block}__accordion .ui-accordion__header) {
    @include fontBoldRegular;
    padding: 12px 16px;
  }

  @include tablet {
    display: block;
    margin-top: 32px;
  }
  .#{$block} {
    &__wrapper {
      display: flex;
      flex-direction: column;
    }

    &__wrapper-item {
      display: flex;
      flex-direction: column;
      padding: 8px 0;
      gap: 0;
      align-self: stretch;
      border-bottom: 1px solid color(grey-silver);

      @include tablet {
        flex-direction: row;
        align-items: center;
        gap: 10px;
        padding: 8px;
      }
    }

    &__wrapper-item-value {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;
    }

    &__delivery-terms {
      padding: 0 8px;
      color: color(primary);
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;
      margin-top: 9px;
      display: none;

      @include tablet {
        display: block;
      }
    }

    &__delivery-terms {
      color: color(primary);
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;
      margin-top: 9px;
      display: block;
    }

    &__wrapper-item-desc {
      @include small-desktop {
        white-space: inherit;
        font-size: 14px;
        font-weight: 400;
        line-height: 24px;
      }
    }

    &__accordion {
      border-bottom: 1px solid color(grey-whisper);
      border-top: 1px solid color(grey-whisper);

      @include tablet {
        border: none;
      }
    }
  }
}
</style>
