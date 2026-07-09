<template>
  <div :class="b(true)">
    <div :class="b('products-left')">
      <div :class="b('back-shop')">
        <UiIcon
          :name="IconName.ARROW_RIGHT"
          width="16"
          height="16"
          :class="b('arrow-left')"
        />
        <NuxtLink :to="routerPath.index()" :class="b('shop-text')">
          Назад к покупкам
        </NuxtLink>
      </div>
      <div :class="b('title')">
        <p :class="b('title-text')">Корзина</p>
        <p :class="b('clear')" @click="visibleClearModal">Очистить корзину</p>
      </div>

      <CheckoutProductBlock
        v-for="(block, index) in blocks"
        :key="index"
        ref="checkoutBlocksRef"
        :block="block"
      />

      <div v-if="isPickupAnotherDay" :class="b('pickup-another-day-info')">
        Обратите внимание на дату доставки заказа в аптеку!
      </div>
    </div>

    <ModalDialog
      v-if="modalOpen"
      :show="modalOpen"
      max-width="500px"
      border-radius="4px"
      @close="visibleClearModal"
    >
      <template #header>
        <p :class="b('modal-title')">{{ $t('checkout.clearModalTitle') }}</p>
        <p :class="b('modal-description')">
          {{ $t('checkout.clearModalDescription') }}
        </p>
      </template>
      <template #content>
        <div :class="b('modal-action')">
          <FormButton @click="visibleClearModal">
            {{ $t('checkout.no') }}
          </FormButton>
          <FormButton :style-type="ButtonStyle.BORDER" @click="clearProducts">
            {{ $t('checkout.yes') }}
          </FormButton>
        </div>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import CheckoutProductBlock from '@/pages/checkout/components/checkout-products/checkout-product-block';
import { unlockBodyScroll } from '@/shared/lib/lock-scroll';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { routerPath } from '@/router';

const checkoutBlocksRef = ref<Array<{ scrollToHead: () => void }>>([]);
const modalOpen = ref(false);

const checkoutStore = useCheckoutStore();

const blocks = computed(() => {
  return checkoutStore.state.shippingGroups;
});

const isPickupAnotherDay = computed(() => {
  return blocks.value.find((block) => block.isPickupAnotherDay);
});

function visibleClearModal() {
  modalOpen.value = !modalOpen.value;
  unlockBodyScroll();
}

async function clearProducts() {
  modalOpen.value = !modalOpen.value;
  unlockBodyScroll();
  await checkoutStore.clearBasket();
}
function scrollToHead() {
  checkoutBlocksRef.value[0].scrollToHead();
}

defineExpose({
  scrollToHead,
});

const { b } = useStyle('checkout-products');
</script>

<style scoped lang="scss">
$block: 'checkout-products';

.#{$block} {
  margin-top: 16px;

  @include small-desktop {
    display: flex;
    gap: 32px;
    margin-top: 32px;
  }

  &__products-left {
    width: 100%;
  }

  &__title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;
  }

  &__title-text {
    @include fontH4;
    @include tablet {
      @include fontBoldH3;
      line-height: 32px;
    }
  }

  &__clear {
    @include fontReg13;
    color: color(grey-dim);

    @include tablet {
      display: block;
      @include fontCapture(20px);
    }

    @include hover {
      color: color(primary);
    }
  }

  &__back-shop {
    display: none;
    color: color(primary);

    @include tablet {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    @include hover {
      color: color(secondary);
    }
  }

  &__arrow-left {
    transform: rotate(180deg);
  }

  &__shop-text {
    @include fontBoldRegular;
    text-decoration: none;
    color: currentColor;
  }

  &__modal-title {
    margin-top: 40px;
    text-align: center;
    @include fontBoldH3;
  }

  &__modal-description {
    text-align: center;
    margin-top: 16px;
  }

  &__modal-action {
    margin-top: 18px;
    margin-bottom: 60px;
    display: flex;
    justify-content: center;
    gap: 24px;
  }

  &__pickup-another-day-info {
    @include fontRegular;

    margin-top: 24px;
    background-color: #94e3f7;
    border-radius: 4px;
    border: 1px solid #000;
    line-height: 1.2;
    padding: 8px 16px;
    width: fit-content;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
