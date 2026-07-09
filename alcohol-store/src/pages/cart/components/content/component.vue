<template>
  <div :class="b()">
    <div :class="b('top')">
      <div :class="b('title')">
        <h2>Корзина</h2>
      </div>

      <div :class="b('top-left')">
        <ShareButton @click="isModalOpened = true" />
        <SvgIcon
          :class="b('delete-icon')"
          name="delete"
          @click="isDeleteModalOpened = true"
        />
      </div>
    </div>

    <UiCheckbox
      :class="b('checkbox')"
      v-model:value="selectAll"
      label="Выбрать все"
    />
    <CartSection
      :select-all="selectAll"
      :shipping-groups="shippingGroups"
      @update:product="updateProduct"
    />
  </div>

  <ModalDialog v-model:show="isModalOpened" max-width="500px">
    <template #content>
      <SocialShareModal
        :social-images="socialImages"
        title="Поделиться товаром"
      />
    </template>
  </ModalDialog>

  <ModalDialog v-model:show="isDeleteModalOpened" max-width="460px">
    <template #content>
      <div :class="b('delete-modal')">
        <h1 :class="b('delete-modal-title')">Удаление товара</h1>
        <p :class="b('delete-modal-text')">
          Вы уверены, что хотите удалить выбранные товары из корзины?
        </p>
        <div :class="b('delete-modal-buttons-block')">
          <UiButton
            :class="b('delete-modal-button')"
            name="Удалить"
            :size="BtnSizes.Large"
            @click="onDeleteSelected"
          />
          <UiButton
            :class="b('delete-modal-button')"
            name="Отмена"
            :color="BtnColors.GhostLavender"
            :size="BtnSizes.Large"
            @click="isDeleteModalOpened = false"
          />
        </div>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { ShareButton } from '~/features/share-button';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { SocialShareModal } from '~/features/social-share-modal';
import SocialImagesOk from '~/assets/images/product/socials/ok.png';
import SocialImagesVk from '~/assets/images/product/socials/vk.png';
import SocialImagesTBank from '~/assets/images/product/socials/t-bank.png';
import SocialImagesCheckmark from '~/assets/images/product/socials/checkmark.png';
import SocialImagesYandex from '~/assets/images/product/socials/yandex.png';
import { CartSection } from '~/pages/cart/components/section';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { UiCheckbox } from '~/shared/ui/checkbox';
import { type CheckoutShippingGroup } from '~/entities/checkout/model/our-model';
import {
  OrderItemType,
  type CheckoutProduct,
} from '~/entities/checkout/model/server-model';
import { useCartStore } from '~/entities/cart/store';

const props = defineProps<{
  shippingGroups?: CheckoutShippingGroup[];
}>();

const emit = defineEmits<{
  (e: 'update:shippingGroups', value: CheckoutShippingGroup[]): void;
  (e: 'update:selectAll', value: boolean): void;
}>();

const cartStore = useCartStore();
const isModalOpened = ref(false);
const isDeleteModalOpened = ref(false);

const selectAll = computed<boolean>({
  get: () => {
    if (!props.shippingGroups?.length) return false;
    return props.shippingGroups.every((group) =>
      group.items?.every((item) => item.checked ?? false),
    );
  },
  set: (value: boolean) => {
    if (props.shippingGroups) {
      const newShippingGroups = props.shippingGroups.map((group) => ({
        ...group,
        items:
          group.items?.map((item) => ({
            ...item,
            checked: value,
          })) || [],
      }));
      emit('update:shippingGroups', newShippingGroups);
    }
  },
});

function updateProduct(
  groupIndex: number,
  itemIndex: number,
  product: CheckoutProduct,
) {
  if (!props.shippingGroups) return;

  const newShippingGroups = [...props.shippingGroups];
  if (newShippingGroups[groupIndex] && newShippingGroups[groupIndex].items) {
    newShippingGroups[groupIndex].items = [
      ...newShippingGroups[groupIndex].items,
    ];
    newShippingGroups[groupIndex].items[itemIndex] = product;
  }

  emit('update:shippingGroups', newShippingGroups);
}

async function onDeleteSelected() {
  if (!props.shippingGroups) return;

  const selectedItems: Array<{
    id: string;
    quantity: number;
    type: OrderItemType;
  }> = [];

  props.shippingGroups.forEach((group) => {
    group.items?.forEach((item) => {
      if (item.checked) {
        selectedItems.push({
          id: item.id,
          quantity: -item.quantity,
          type: item.type,
        });
      }
    });
  });

  await selectedItems.reduce(async (prevPromise, item) => {
    await prevPromise;
    return cartStore.updateProduct(item);
  }, Promise.resolve());

  await cartStore.fetchInitialState();
  await cartStore.fetchCart();

  isDeleteModalOpened.value = false;
}

const socialImages = [
  { id: 0, imageUrl: SocialImagesOk },
  { id: 1, imageUrl: SocialImagesVk },
  { id: 2, imageUrl: SocialImagesTBank },
  { id: 3, imageUrl: SocialImagesCheckmark },
  { id: 4, imageUrl: SocialImagesYandex },
];

const { b } = useStyle('cart-content');
</script>

<style scoped lang="scss">
$block: 'cart-content';

.#{$block} {
  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;

    &-left {
      display: flex;
      align-items: center;
      gap: 24px;
    }
  }

  &__title {
    display: flex;
    align-items: center;
    gap: 4px;

    h2 {
      font-weight: 700;
      font-size: 28px;
      line-height: 120%;

      @include small-desktop {
        font-weight: 700;
        font-size: 40px;
        line-height: 130%;
      }
    }
  }

  &__share {
    display: flex;
    align-items: center;
    align-self: end;
    gap: 4px;
  }

  &__share-text {
    display: none;

    @include small-desktop {
      display: block;
      font-weight: 600;
      line-height: 140%;
      color: color(amethyst-purple);
    }
  }

  &__delete-icon {
    color: color(amethyst-purple);
    cursor: pointer;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }
  }

  &__checkbox {
    margin-top: 24px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__delete-modal {
    &-title {
      color: color(dark-violet);
      font-size: 18px;
      font-weight: 600;
      line-height: 120%;

      @include small-desktop {
        font-size: 24px;
        font-weight: 700;
      }
    }

    &-text {
      color: color(dark-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 140%;
      margin-top: 8px;

      @include small-desktop {
        font-size: 16px;
        margin-top: 12px;
      }
    }

    &-buttons-block {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-top: 16px;

      @include small-desktop {
        margin-top: 20px;
      }
    }

    &-button {
      max-width: 161px !important;

      @include small-desktop {
        max-width: 200px !important;
      }
    }
  }
}
</style>
