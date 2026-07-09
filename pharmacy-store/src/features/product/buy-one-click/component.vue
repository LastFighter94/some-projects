<template>
  <div>
    <FormButton
      :size="ButtonSize.MEDIUM"
      :style-type="buttonStyleType"
      :class="b('button', { block: buttonBlock })"
      @click="isBuyOneClickOpened = true"
    >
      {{ $t('addToBasket.buyOneClick') }}
    </FormButton>

    <BuyOneClickDialog
      v-if="isBuyOneClickOpened"
      :show="isBuyOneClickOpened"
      :pharmacy="pharmacy"
      :storehouses="storehouses"
      :is-authorized="isAuthorized"
      :is-loading-create="isLoadingCreate"
      :is-error-create="isErrorCreateOrder"
      @update:show="isBuyOneClickOpened = false"
      @buy="tryToBuyOneClick"
    />

    <SignInModal
      v-if="isSignInModalOpened"
      v-model:show="isSignInModalOpened"
      :need-for-reload="false"
      @logged-in="onBuyOneClick"
    />
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { BuyOneClickDialog } from './dialog';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import {
  BuyOneClickRequest,
  PharmacyInfoItem,
  PharmacyStorehouse,
  ProductExpirationDateType,
} from '@/entities/product/model';
import { useUserStore } from '@/entities/user';
import { ProductBuyOneClickPurchaseEvent } from '@/features/product/buy-one-click/model';
import { useLocalStorage } from '@/shared/lib/browser';
import { ONE_CLICK_DATA } from '@/shared/config';
import { createOrderBuyOneClick } from '@/features/product/buy-one-click/shared.ts';

const SignInModal = defineAsyncComponent(
  () => import('@/features/user/authorization-modal/component.vue'),
);

const props = defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem | null>,
    default: () => {},
  },
  storehouses: {
    type: Array as PropType<Array<PharmacyStorehouse>>,
    default: () => [],
  },
  buttonStyleType: {
    type: String as PropType<ButtonStyle>,
    default: ButtonStyle.BORDER,
  },
  buttonBlock: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('buy-one-click');

const { isAuthorized } = useUserStore();

const isBuyOneClickOpened = ref(false);
const isSignInModalOpened = ref(false);
const isLoadingCreate = ref(false);
const isErrorCreateOrder = ref(false);
const purchaseRequestData = ref<BuyOneClickRequest | null>(null);

function onOpenSignInModal() {
  isBuyOneClickOpened.value = false;
  isSignInModalOpened.value = true;

  // если данные сформированы и мы не авторизованы - сохраним данные в сторадж
  if (purchaseRequestData.value) {
    const oneClickData = useLocalStorage<BuyOneClickRequest | {}>(
      ONE_CLICK_DATA,
      {},
    );
    oneClickData.set(purchaseRequestData.value);
  }
}

function tryToBuyOneClick({
  quantity,
  priceType,
  productId,
  type,
}: ProductBuyOneClickPurchaseEvent) {
  purchaseRequestData.value = {
    id: productId,
    priceType: priceType || ProductExpirationDateType.CUSTOMER,
    quantity,
    storeId: props.pharmacy?.id || '',
    type,
  };

  if (isAuthorized) {
    onBuyOneClick();
  } else {
    onOpenSignInModal();
  }
}

async function onBuyOneClick() {
  if (!purchaseRequestData.value) return;

  // запрос уже идет
  if (isLoadingCreate.value) {
    return;
  }

  isLoadingCreate.value = true;
  isErrorCreateOrder.value = false;

  const resultCreate = await createOrderBuyOneClick(purchaseRequestData.value);

  isLoadingCreate.value = false;
  isErrorCreateOrder.value = !resultCreate;
}
</script>

<style lang="scss" scoped>
.buy-one-click {
  &__button {
    &--block {
      width: 100%;
    }
  }
}
</style>
