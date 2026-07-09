<template>
  <div :key="key" :class="b(true)">
    <template
      v-if="!isDefaultTheme || (isDefaultTheme && !isQuickPurchaseAllowed)"
    >
      <FormButton
        v-if="count === min"
        v-bind="themeBtnProps"
        :class="b('button', { full }, true)"
        @click="buy"
      >
        <span :class="mobileBtnText ? b('desktop-btn-text') : null">
          {{ desktopBtnText || $t('addToBasket.button') }}
        </span>
        <span v-if="mobileBtnText" :class="b('mobile-btn-text')">
          {{ mobileBtnText }}
        </span>
      </FormButton>
      <FormCounter
        v-else
        :text="text"
        :block-add-btn="blockAddBtn"
        :is-loading="isLoading"
        :class="b('button', { full }, true)"
        @add="add(itemType)"
        @remove="remove"
      />
    </template>
    <FormButton
      v-if="isQuickPurchaseAllowed"
      v-bind="themeQuickBtnProps"
      :class="b('button', { full }, true)"
    >
      {{ $t('addToBasket.quickButton') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { computed, PropType } from 'vue';
import { useI18n } from 'vue-i18n';
import emitter from '@/utils/globalEventEmitter';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { FormCounter } from '@/shared/ui/form/counter';
import { useStyle } from '@/shared/lib/style';
import { useCartStore } from '@/entities/cart';
import { ProductExpirationDateType } from '@/entities/product';
import { GtmEventForCart } from '@/features/analytics/gtm';
import { OrderItemType } from '@/entities/checkout';

const props = defineProps({
  id: {
    type: String,
    default: '',
  },
  priceType: {
    type: String as PropType<ProductExpirationDateType>,
    default: '',
  },
  price: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 100,
  },
  min: {
    type: Number,
    default: 0,
  },
  isQuickPurchaseAllowed: {
    type: Boolean,
    default: true,
  },
  full: {
    type: Boolean,
    default: false,
  },
  desktopBtnText: {
    type: String,
    default: '',
  },
  mobileBtnText: {
    type: String,
    default: '',
  },
  dataForAnalytics: {
    type: Object as PropType<GtmEventForCart | null>,
    default: () => null,
  },
  isCheckoutRecommended: {
    type: Boolean,
    default: false,
  },
  itemType: {
    type: String as PropType<OrderItemType>,
    default: OrderItemType.PRODUCT,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { t } = useI18n();
const cartStore = useCartStore();

const { count, isLoading, add, remove } = cartStore.useButtons({
  id: props.id,
  max: props.max,
  min: props.min,
  dataForAnalytics: props.dataForAnalytics,
  itemType: props.itemType,
});

const text = computed(() => `${count.value} ${t('addToBasket.counter')}`);
const blockAddBtn = computed(() => count.value === props.max);
const key = ref('loading');

const themeBtnProps = computed(() => {
  return {
    isLoading: isLoading.value,
    size: isDefaultTheme ? ButtonSize.SMALL : ButtonSize.MEDIUM,
  };
});
const themeQuickBtnProps = computed(() => {
  return {
    styleType: isDefaultTheme ? ButtonStyle.FILLED : ButtonStyle.BORDER,
    ...themeBtnProps.value,
  };
});

function buy() {
  add(props.itemType);
  emitter.emit('openNotificationModal', true);
}

onMounted(() => {
  /*
    Необходим для re-render компонента
    Без этого реактивные переменные теряют связь
    при переходе с сервера на клиент
   */
  key.value = 'loaded';
});

const { b } = useStyle('add-to-basket');
</script>

<style scoped lang="scss">
$block: 'add-to-basket';

.#{$block} {
  &--theme--gz {
    display: flex;
    gap: 8px 12px;
  }

  &__button--full {
    &.#{$block}__button--theme--gz {
      flex-grow: 1;
      flex-basis: 127px;
    }
  }

  &__button--full {
    &.#{$block}__button--theme--366 {
      width: 100%;
    }
  }

  &__desktop-btn-text {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__mobile-btn-text {
    @include tablet {
      display: none;
    }
  }
}
</style>
