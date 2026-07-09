<template>
  <div :class="b(true)" @click="modalVisible = true">
    <UiIcon :class="b('stars-icon')" :name="IconName.STARS" />

    <span v-if="!hiddenTitle" :class="b('title')">
      {{ $t('product.card.aiSummary') }}
    </span>

    <ModalDialog
      :show="modalVisible"
      :is-fullscreen="{ mobile: true }"
      :view="ModalDialogViews.INFO"
      max-width="520px"
      :min-height="modalMinHeight"
      @update:show="triggerShowModal"
    >
      <template #header>
        <h1 :class="b('modal-title')">{{ $t('product.card.aiSummary') }}</h1>
      </template>
      <template #content>
        <div :class="b('modal-container')">
          <h2 :class="b('modal-subtitle')">{{ title }}</h2>

          <div
            ref="contentRef"
            :class="b('content')"
            :style="{ minHeight: contentMinHeight, minWidth: contentMinWidth }"
            v-html="animatedContent || aiSummary"
          />

          <div :class="b('pharmacy-info', { 'have-price': !!canBuy })">
            <p :class="b('description')">
              {{ $t('product.card.consultWithDoctor') }}
            </p>
            <!--            <p v-if="shipToStoresCount" :class="b('info-line')">-->
            <!--              <UiIcon-->
            <!--                :class="b('info-icon')"-->
            <!--                :name="IconName.BAG"-->
            <!--                width="18"-->
            <!--                height="18"-->
            <!--              />-->
            <!--              {{ $t('product.card.today') }} {{ shipToStoresCount }}-->
            <!--              {{ availablePharmacy }}-->
            <!--            </p>-->
            <!--            <p v-if="pickupStoresCount" :class="b('info-line')">-->
            <!--              <UiIcon-->
            <!--                :class="b('info-icon')"-->
            <!--                :name="IconName.CLOCK"-->
            <!--                width="18"-->
            <!--                height="18"-->
            <!--              />-->
            <!--              {{ $t('product.card.after') }} {{ pickupStoresCount }}-->
            <!--              {{ availableStock }}-->
            <!--            </p>-->
            <!--            <p v-if="!withReceipt" :class="b('info-line')">-->
            <!--              <UiIcon-->
            <!--                :class="b('info-icon')"-->
            <!--                :name="IconName.TRUCK_V2"-->
            <!--                width="18"-->
            <!--                height="18"-->
            <!--              />-->
            <!--              {{ $t('product.card.atHome') }}-->
            <!--            </p>-->
          </div>

          <div v-if="canBuy" :class="b('price-container')">
            <div :class="b('price')">
              <UiPrice
                :class="b('price', true)"
                :price="price"
                :discount-price="discountPrice"
              >
                <ProductChip
                  v-if="discountPercent"
                  :label="percent"
                  :type="ProductChipType.DISCOUNT"
                />
              </UiPrice>
            </div>

            <AddToBasket
              :id="id"
              :price="price"
              :price-type="priceType"
              :item-type="itemType"
              :data-for-analytics="dataForAnalytics"
              :is-quick-purchase-allowed="false"
              :class="b('basket', true)"
              full
            />
          </div>
        </div>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue';
import { PropType } from 'vue/dist/vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ModalDialog, ModalDialogViews } from '@/shared/ui/modal/dialog';
import { UiPrice } from '@/shared/ui/price';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { ProductExpirationDateType } from '@/entities/product';
import { AddToBasket } from '@/features/product/add-to-basket';
import { OrderItemType } from '@/entities/checkout';
import { GtmEventForCart } from '@/features/analytics/gtm';
import declensionOfNum from '@/shared/lib/declension-of-num';
import { AVAILABLE_PHARMACY_LOCALE } from '@/shared/config';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  price: {
    type: Number,
    default: 0,
  },
  discountPrice: {
    type: Number,
    default: 0,
  },
  discountPercent: {
    type: String,
    default: '',
  },
  percent: {
    type: String,
    default: '',
  },
  hasInStock: {
    type: Boolean,
    default: false,
  },
  id: {
    type: String,
    default: '',
  },
  priceType: {
    type: String as PropType<ProductExpirationDateType>,
    default: '',
  },
  dataForAnalytics: {
    type: Object as PropType<GtmEventForCart | null>,
    default: () => null,
  },
  aiSummary: {
    type: String,
    default: '',
  },
  pickupStoresCount: {
    type: Number,
    default: 0,
  },
  shipToStoresCount: {
    type: Number,
    default: 0,
  },
  withReceipt: {
    type: Boolean,
    default: false,
  },
  itemType: {
    type: String as PropType<OrderItemType>,
    default: OrderItemType.BUNDLE,
  },
  hiddenTitle: {
    type: Boolean,
    default: false,
  },
});

const modalVisible = ref(false);
const animationInterval = ref<NodeJS.Timeout | null>(null);
const animatedContent = ref('');
const currentCharIndex = ref(0);
const contentRef = ref<HTMLElement | null>(null);
const modalMinHeight = ref('auto');
const contentMinHeight = ref('auto');
const contentMinWidth = ref('auto');

const canBuy = computed(() => {
  return (
    props.price &&
    props.hasInStock &&
    props.priceType === ProductExpirationDateType.CUSTOMER
  );
});

const availablePharmacy = computed(() =>
  declensionOfNum(props.pickupStoresCount, AVAILABLE_PHARMACY_LOCALE),
);

const availableStock = computed(() =>
  declensionOfNum(props.shipToStoresCount, AVAILABLE_PHARMACY_LOCALE),
);

function extractPlainText(html: string): string {
  if (!html) return '';
  if (process.client) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || '';
  }
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const plainText = computed(() => extractPlainText(props.aiSummary));
const letters = computed(() => {
  if (!plainText.value) return [];
  return plainText.value
    .split('')
    .filter((char) => char.trim().length > 0 || char === ' ' || char === '\n');
});

// Функция для фиксации размеров (замораживает layout)
function setContentDimensions() {
  if (process.server || !contentRef.value || !props.aiSummary) return;

  animatedContent.value = props.aiSummary;

  nextTick(() => {
    if (contentRef.value) {
      const rect = contentRef.value.getBoundingClientRect();
      contentMinHeight.value = `${contentRef.value.scrollHeight}px`; // Фиксируем высоту
      contentMinWidth.value = `${Math.max(rect.width, 300)}px`; // Фиксируем ширину (min 300px, чтобы слова не "прыгали")
      modalMinHeight.value = `${contentRef.value.scrollHeight + 150}px`;
    }

    animatedContent.value = '';
    currentCharIndex.value = 0;
  });
}

function startAnimation() {
  if (process.server || !letters.value.length || animationInterval.value)
    return;

  animatedContent.value = letters.value
    .map(
      (char, idx) =>
        `<span class="animated-char" style="animation-delay: ${idx * 0.05}s; visibility: hidden;">${char}</span>`,
    )
    .join('');

  currentCharIndex.value = 0;

  animationInterval.value = setInterval(() => {
    if (currentCharIndex.value < letters.value.length) {
      const spans = contentRef.value?.querySelectorAll('.animated-char');
      if (spans && spans[currentCharIndex.value]) {
        const span = spans[currentCharIndex.value] as HTMLElement;
        span.style.visibility = 'visible';
        span.style.opacity = '1';
        span.style.transform = 'translateX(0) scale(1)';
      }

      currentCharIndex.value += 1;
    } else {
      clearInterval(animationInterval.value!);
      animationInterval.value = null;
      nextTick(() => {
        animatedContent.value = props.aiSummary;
      });
    }
  }, 10);
}

function stopAnimation() {
  if (animationInterval.value) {
    clearInterval(animationInterval.value);
    animationInterval.value = null;
  }
  currentCharIndex.value = 0;
  animatedContent.value = '';
  contentMinHeight.value = 'auto';
  contentMinWidth.value = 'auto';
  modalMinHeight.value = 'auto';
}

watch(modalVisible, (newVal) => {
  if (process.client) {
    if (newVal) {
      nextTick(() => {
        setContentDimensions();
        nextTick(() => {
          startAnimation();
        });
      });
    } else {
      stopAnimation();
    }
  }
});

function triggerShowModal() {
  modalVisible.value = !modalVisible.value;
}

const { b } = useStyle('ai-summary');
</script>

<style scoped lang="scss">
$block: ai-summary;

.#{$block} {
  @include hover {
    color: color(secondary);
    cursor: pointer;
  }

  &__title {
    @include fontCapture;
    line-height: 20px;
    display: none;
  }

  &__pharmacy-info {
    padding: 12px 0;
    border-top: 1px solid color(lighter-primary);

    &--have-price {
      border-bottom: 1px solid color(lighter-primary);
    }
  }

  &__modal-title {
    @include fontBoldH4;
    line-height: 20px;
    padding: 12px 24px;
    border-bottom: 1px solid color(grey-whisper);
    color: color(mine-shaft);
  }

  &__modal-container {
    padding: 8px 24px;
    min-width: auto;

    @include tablet {
      min-width: 520px;
    }
  }

  &__modal-subtitle {
    @include fontBoldRegular;
    line-height: 24px;
    color: color(mine-shaft);
    margin-bottom: 12px;
  }

  &__price-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
  }

  &__price {
    display: flex;
    flex-direction: column-reverse;

    @include tablet {
      flex-direction: row;
    }
  }

  &__content {
    margin-bottom: 12px;
    overflow: hidden;
    font-family: inherit;
    line-height: 1.5;
    white-space: pre-wrap;
    word-break: keep-all;
    overflow-wrap: break-word;
    hyphens: auto;
    position: relative;

    .animated-char {
      display: inline;
      visibility: hidden;
      opacity: 0;
      transform: translateX(5px) scale(0.95);
      transition:
        visibility 0s linear 0.2s,
        opacity 0.2s ease,
        transform 0.2s ease;
      animation: fadeInChar 0.3s ease forwards;
      color: inherit;
      font-size: inherit;
      line-height: inherit;
    }
  }

  &__info-line {
    @include fontCapture;
    line-height: 20px;
    margin-bottom: 8px;
    color: color(mine-shaft);
    display: flex;
    align-items: center;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__info-icon {
    color: color(primary);
    margin-right: 8px;
  }

  &__description {
    @include fontCapture;
    line-height: 20px;
    color: color(grey-dim);
  }
}

:deep(.ui-price--view--primary) {
  display: flex;
  gap: 0;

  @include tablet {
    gap: 8px;
  }
}

:deep(.ui-price__price) {
  @include fontH2;
  color: color(mine-shaft) !important;
}

:deep(.ui-price__discount-value) {
  @include fontBoldH4;
  order: 2;
}

:deep(.ui-price__discount-line) {
  gap: 4px;
}

:deep(.ui-price__discount-value) {
  text-decoration-color: color(lava);
}

:deep(.form-button) {
  padding: 12px 52px !important;
}

:deep(.modal-dialog) {
  transition: none !important;
  height: auto !important;
}

.#{$block}--theme--366 {
  display: flex;
  align-items: center;
  gap: 8px;
  color: color(primary);
  width: 24px;
  height: 24px;
  justify-content: center;
  border-radius: 50%;
  box-shadow: 0 3px 6px 0 #d5dad899;

  @include tablet {
    width: fit-content;
    height: fit-content;
    justify-content: unset;
    align-items: center;
    border-radius: 0;
    box-shadow: none;
  }

  .#{$block} {
    &__stars-icon {
      width: 16px !important;
      height: 16px !important;

      @include tablet {
        width: 22px !important;
        height: 22px !important;
      }
    }

    &__title {
      @include tablet {
        display: block;
      }
    }
  }
}

.#{$block}--theme--gz {
  display: flex;
  align-items: center;
  gap: 8px;
  color: color(primary);
  width: 28px;
  height: 28px;
  justify-content: center;
  border-radius: 50%;
  box-shadow: 0 3px 6px 0 #d5dad899;

  @include desktop {
    width: fit-content;
    border-radius: 24px;
    padding: 0 6px;
  }

  .#{$block} {
    &__stars-icon {
      width: 18px !important;
      height: 18px !important;
    }

    &__title {
      @include desktop {
        display: block;
      }
    }
  }
}

@keyframes fadeInChar {
  to {
    visibility: visible;
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}
</style>
