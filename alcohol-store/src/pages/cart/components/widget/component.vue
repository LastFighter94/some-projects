<template>
  <div :class="b()">
    <NuxtLink to="/" :class="b('link')">
      <BackStep :name="'Вернуться к покупкам'" />
    </NuxtLink>
    <CartContent
      v-if="shippingGroupsData.length"
      v-model:shipping-groups="shippingGroupsData"
    />
    <CartEmptyPage v-else />
    <MobileFixedPriceBlock v-if="showFixedBlock">
      <template #content>
        <div :class="b('price-fixed')">
          <NuxtLink
            :class="b('link')"
            :to="{ name: routerName.ORDER_REGISTRATION }"
          >
            <p :class="b('text')">К выбору пункта выдачи</p>
          </NuxtLink>
          <p :class="b('price')">от {{ totalPrice }} ₽</p>
        </div>
      </template>
    </MobileFixedPriceBlock>
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
} from 'vue';
import { routerName } from '~/router';
import { MobileFixedPriceBlock } from '~/features/mobile-fixed-price-block';
import { useStyle } from '~/shared/lib/style';
import { BackStep } from '~/features/back-step';
import { CartContent } from '~/pages/cart/components/content';
import { CartEmptyPage } from '~/pages/cart/components/cart-empty-page';
import { useCartStore } from '~/entities/cart/store';

const showFixedBlock = ref(false);
const cartSummaryEl = ref<HTMLElement | null>(null);
const cartStore = useCartStore();

let observer: IntersectionObserver | null = null;
const shippingGroupsData = ref(cartStore.state.shippingGroups || []);

const totalPrice = computed(() => {
  return cartStore.state.totals.totalPrice;
});

watch(
  () => cartStore.state.shippingGroups,
  (newGroups) => {
    if (newGroups) {
      shippingGroupsData.value = [...newGroups];
    }
  },
  { immediate: true },
);

onMounted(() => {
  if (!cartSummaryEl.value) {
    cartSummaryEl.value = document.querySelector(
      '.cart-section__wrapper .cart-summary',
    );
  }

  if (cartSummaryEl.value) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          showFixedBlock.value = !entry.isIntersecting;
        });
      },
      {
        root: null,
        threshold: 0.5,
      },
    );

    observer.observe(cartSummaryEl.value);
  }
});

onBeforeUnmount(() => {
  if (observer && cartSummaryEl.value) {
    observer.unobserve(cartSummaryEl.value);
  }
});

const { b } = useStyle('cart-widget');
</script>

<style scoped lang="scss">
$block: 'cart-widget';

.#{$block} {
  background-color: color(light-grey);
  padding-top: 20px;

  &__price-fixed {
    padding: 5px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    width: 100%;
    border-radius: 40px;
    background-color: color(amethyst-purple);
  }

  &__link {
    text-decoration: none;
  }

  &__text {
    color: color(white);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__price {
    color: color(white);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;
  }
}
</style>
