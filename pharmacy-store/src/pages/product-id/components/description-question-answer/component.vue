<template>
  <div id="product-answers-questions" :class="b(true)">
    <UiAccordion no-collapse-on-desktop :class="b('accordion')">
      <template #header>Вопрос-ответ</template>
      <div :class="b('wrapper')">
        <div :class="b('wrapper-item')">
          <p :class="b('question')">
            По какой цене можно купить {{ productName }} в
            {{ cityStore.activeCityOrRegionDecName }}?
          </p>
          <p :class="b('answer')">
            Цена на {{ productName }} в
            {{ cityStore.activeCityOrRegionDecName }} от {{ minPrice }} руб.
          </p>
        </div>
        <div v-if="manufacturer" :class="b('wrapper-item')">
          <p :class="b('question')">
            Какая компания является производителем {{ productName }}?
          </p>
          <p :class="b('answer')">
            Производителем {{ productName }} является - {{ manufacturer }}
          </p>
        </div>
      </div>
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { useCityStore } from '@/entities/city';

defineProps({
  minPrice: {
    type: String,
    default: '0',
  },
  manufacturer: {
    type: String,
    default: '',
  },
  productName: {
    type: String,
    default: '',
  },
});

const cityStore = useCityStore();

const { b } = useStyle('product-description-question-answer');
</script>

<style scoped lang="scss">
$block: product-description-question-answer;

.#{$block} {
}

.#{$block}--theme--gz {
  :deep(.#{$block}__accordion .ui-accordion__header) {
    @include fontBoldRegular;
    padding: 12px 16px;

    @include tablet {
      padding: 0 0 16px 0;
    }
  }

  :deep(.#{$block}__accordion) {
    max-width: 100% !important;
  }

  @include tablet {
    margin: 16px;
  }

  @include tablet {
    margin: 32px 0 0 0;
  }
  .#{$block} {
    &__wrapper {
      display: flex;
      flex-direction: column;
      row-gap: 10px;

      @include tablet {
        row-gap: 20px;
      }
    }

    &__wrapper-item {
      display: flex;
      flex-direction: column;

      @include tablet {
        row-gap: 8px;
      }
    }

    &__question {
      color: #333;
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;

      @include tablet {
        font-size: 16px;
        line-height: 24px;
      }
    }

    &__answer {
      color: #333;
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;

      @include tablet {
        font-size: 16px;
        font-weight: 400;
        line-height: 24px;
      }
    }

    &__accordion {
      border-bottom: 1px solid color(grey-whisper);

      @include tablet {
        border: none;
      }
    }
  }
}
</style>
