<template>
  <div :class="b(true)">
    <div
      v-for="icon in userActionsIcons"
      :key="icon.id"
      :class="[
        b('actions'),
        { [b('is-heart')]: icon.id === 2 },
        { [b('is-cart')]: icon.id === 3 },
      ]"
    >
      <div :class="b('icon-wrapper')">
        <img
          v-if="icon.id !== 1"
          :src="icon.icon"
          alt="image"
          :class="b('icon')"
        />

        <span v-if="icon.count" :class="b('count')">
          {{ getIconCount(icon.id) }}
        </span>
      </div>

      <HeaderDropdown v-if="icon.id === 1">
        <template #body>
          <img :src="icon.icon" alt="image" :class="b('icon')" />
        </template>

        <div v-if="!isAuthorized" :class="b('dropdown-user-profile')">
          <div :class="b('dropdown-user-profile-description')">
            <p>
              Войдите, чтобы делать покупки, отслеживать заказы и пользоваться
              персональными скидками.
            </p>
            <p>После входа вы сможете создать аккаунт юрлица.</p>
          </div>

          <UiButton
            :size="BtnSizes.Expends"
            :color="BtnColors.GhostLavender"
            name="Войти или зарегистрироваться"
            @click="
              () => {
                authModalStore.setIsShowAuthLogic(true);
                authModalStore.setIsShowPhoneAuthModal(true);
              }
            "
          />
          <!-- десктоп -->
        </div>

        <div v-else :class="b('dropdown-user-profile-authorized')">
          <div :class="b('user-info')">
            <p :class="b('name')">Константинова Екатерина</p>
            <p :class="b('sale')"><SvgIcon name="wine" /> Скидка 5%</p>
          </div>

          <div :class="b('list')">
            <NuxtLink
              v-for="link in profileLinks"
              :key="link.name"
              :to="link.path"
              :class="b('list-item')"
            >
              {{ link.name }}
            </NuxtLink>

            <p
              :class="[b('list-item'), b('logout')]"
              @click="
                () => {
                  isModalOpened = true;
                  logout();
                }
              "
            >
              <SvgIcon :class="b('logout-icon')" name="logout" />
              Выйти
            </p>
          </div>
        </div>
      </HeaderDropdown>

      <HeaderDropdown v-if="icon.id === 2">
        <template #body>
          <div :class="b('favorites-dropdown')">
            <template v-if="isAuthorized && favoritesCount <= 0">
              <p :class="b('favorites-dropdown-title')">Избранное</p>
              <div :class="b('favorites-dropdown-info')">
                <p :class="b('favorites-dropdown-text')">
                  У вас пока нет избранных товаров.
                </p>
                <p :class="b('favorites-dropdown-text')">
                  Используйте каталог или поиск, чтобы найти интересующий вас
                  алкоголь.
                </p>
              </div>
              <UiButton
                :class="b('favorites-dropdown-button')"
                :size="BtnSizes.VerySlim"
                name="Открыть каталог"
              />
            </template>

            <template v-else-if="!isAuthorized">
              <p :class="b('favorites-dropdown-title')">Избранное</p>
              <div :class="b('favorites-dropdown-info')">
                <p :class="b('favorites-dropdown-text')">
                  Войдите, если уже добавляли товары в избранное в своем
                  аккаунте или добавьте новые из каталога.
                </p>
              </div>
              <UiButton
                :class="b('favorites-dropdown-button')"
                :size="BtnSizes.VerySlim"
                name="Войти"
                @click="
                  () => {
                    authModalStore.setIsShowAuthLogic(true);
                    authModalStore.setIsShowPhoneAuthModal(true);
                  }
                "
              />
            </template>

            <template v-else>
              <p :class="b('favorites-dropdown-title')">Избранное</p>
              <div :class="b('cards')">
                <HeaderDropdownCardItem
                  v-for="product in favoriteItems"
                  :key="product.id"
                  :country="product.additionalProperties?.country || '-'"
                  :price="getFavoriteItemPrice(product)"
                  :image-url="product.mainImage || null"
                  :name="product.name"
                  :product-url="product.url"
                />
              </div>

              <div :class="b('button-to-store-wrapper')">
                <NuxtLink
                  :class="b('link')"
                  :to="currentPages[routerName.FAVORITES]"
                >
                  <UiButton
                    :class="b('button-to-store')"
                    :size="BtnSizes.VerySlim"
                    name="Перейти в избранное"
                  />
                </NuxtLink>
              </div>
            </template>
          </div>
        </template>
      </HeaderDropdown>

      <HeaderDropdown v-if="icon.id === 3">
        <template #body>
          <div :class="b('cart-dropdown')">
            <template v-if="isAuthorized && cartCount <= 0">
              <p :class="b('cart-dropdown-title')">Корзина</p>
              <div :class="b('cart-dropdown-info')">
                <p :class="b('cart-dropdown-text')">
                  У вас пока нет товаров в корзине.
                </p>
                <p :class="b('cart-dropdown-text')">
                  Используйте каталог или поиск, чтобы найти интересующий вас
                  алкоголь.
                </p>
              </div>

              <UiButton
                :class="b('cart-dropdown-button')"
                :size="BtnSizes.VerySlim"
                name="Открыть каталог"
              />
            </template>

            <template v-else-if="!isAuthorized">
              <p :class="b('cart-dropdown-title')">Корзина</p>
              <div :class="b('cart-dropdown-info')">
                <p :class="b('cart-dropdown-text')">
                  Войдите, если уже добавляли товары в корзину в своем аккаунте
                  или добавьте новые из каталога.
                </p>
              </div>
              <UiButton
                :class="b('cart-dropdown-button')"
                :size="BtnSizes.VerySlim"
                name="Открыть каталог"
              />
            </template>

            <template v-else>
              <p :class="b('cart-dropdown-title')">Корзина</p>
              <div :class="b('cards')">
                <HeaderDropdownCardItem
                  v-for="card in cartItems"
                  :key="card.id"
                  :country="card.country || '-'"
                  :price="getCartItemPrice(card)"
                  :image-url="card?.mainImage"
                  :name="card.name"
                  :product-url="card.url"
                  delete-icon
                  @delete="onDeleteClick(card)"
                />
              </div>

              <div :class="b('button-to-store-wrapper')">
                <NuxtLink
                  :class="b('link')"
                  :to="currentPages[routerName.CART]"
                >
                  <UiButton
                    :class="b('button-to-store')"
                    :size="BtnSizes.VerySlim"
                    name="Перейти в корзину"
                  />
                </NuxtLink>
              </div>
            </template>
          </div>
        </template>
      </HeaderDropdown>
    </div>

    <ModalDialog
      v-model:show="isModalOpened"
      :view="ModalDialogViews.SECONDARY"
      max-width="460px"
    >
      <template #content>
        <HeaderLogoutModal
          @logout="
            () => {
              isModalOpened = false;
              logout();
            }
          "
          @cancel="isModalOpened = false"
        />
      </template>
    </ModalDialog>

    <ModalDialog
      v-model:show="isDeleteModalOpened"
      :view="ModalDialogViews.SECONDARY"
      max-width="460px"
    >
      <template #content>
        <DeleteModal
          title="Удаление товара"
          @delete="onDelete"
          @cancel="isDeleteModalOpened = false"
        >
          <template #content>
            <p :class="b('modal-text')">
              Вы уверены, что хотите удалить этот товар из корзины?
            </p>
          </template>
        </DeleteModal>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { navigateTo, useAsyncData } from 'nuxt/app';
import { useUserStore } from '~/entities/user/store.ts';
import { useStyle } from '~/shared/lib/style';
import { useAuthModalStore } from '~/entities/user/auth-modal-store.ts';
import { useFavoriteStore } from '~/entities/favorite/store';
import { useCartStore } from '~/entities/cart/store';
import { productApi } from '~/entities/product';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { HeaderDropdown } from '~/features/header/header-dropdown';
import { HeaderLogoutModal } from '~/features/header/logout-modal';
import { HeaderDropdownCardItem } from '~/features/header/dropdown-card-item';
import { DeleteModal } from '~/features/delete-modal';
import {
  userActionsIcons,
  profileLinks,
} from '~/features/header/user-action-icon';
import { currentPages, routerName } from '~/router';
import type { ProductFromList } from '~/entities/product/model/server-model.ts';
import {
  type CheckoutProduct,
  OrderItemType,
} from '~/entities/checkout/model/server-model';
import type { CartItemRequest } from '~/entities/cart/model/server-model';

const authModalStore = useAuthModalStore();
const favoriteStore = useFavoriteStore();
const cartStore = useCartStore();

function logout() {
  useUserStore().clearUser();
  navigateTo({ name: routerName.INDEX });
}

const isModalOpened = ref(false);
const isDeleteModalOpened = ref(false);
const itemToDelete = ref<CheckoutProduct | null>(null);

const isAuthorized = computed(() => {
  return useUserStore().isAuthorized;
});

const favoritesCount = computed(() => favoriteStore.favoriteCount);
const cartCount = computed(() => {
  return cartStore.state?.totals?.totalAmount || 0;
});
const cartProductsData = ref<ProductFromList[]>([]);

function getIconCount(iconId: number) {
  switch (iconId) {
    case 2:
      return favoriteStore.getFavoriteItemsData.length;
    case 3:
      return cartCount.value;
    default:
      return null;
  }
}

async function fetchCartProducts() {
  if (cartStore.cart && cartStore.cart.items.length > 0) {
    const cartProductIds = cartStore.cart.items.map((item) => item.id);

    try {
      const products = await productApi.getProductsByIds(cartProductIds);
      if (products) {
        cartProductsData.value = products;
      } else {
        cartProductsData.value = [];
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      cartProductsData.value = [];
    }
  } else {
    cartProductsData.value = [];
  }
}

function onDeleteClick(card: CheckoutProduct) {
  itemToDelete.value = card;
  isDeleteModalOpened.value = true;
}

async function onDelete() {
  if (!itemToDelete.value) return;

  const dataDecrease: CartItemRequest = {
    id: itemToDelete.value.id,
    quantity: -itemToDelete.value.quantity,
    type: OrderItemType.PRODUCT,
  };

  await cartStore.updateProduct(dataDecrease);
  await cartStore.fetchInitialState();

  isDeleteModalOpened.value = false;
  itemToDelete.value = null;
}

watch(
  () => cartStore.cart?.items,
  async () => {
    await fetchCartProducts();
  },
  { deep: true },
);

await useAsyncData('headerData', async () => {
  await favoriteStore.getFavoriteItems();
  await cartStore.fetchInitialState();
  const { productIds } = favoriteStore.favoriteItems;
  if (productIds.length) {
    await favoriteStore.fetchFavoriteProductsData(productIds);
  }
  await cartStore.fetchCart();
  await fetchCartProducts();
});

const cartItems = computed(() => {
  return cartStore.state.shippingGroups[0]?.items;
});

const favoriteItems = computed(() => {
  return favoriteStore.getFavoriteItemsData.slice(0, 5);
});

const getFavoriteItemPrice = computed(() => {
  return (product: ProductFromList) =>
    product.prices?.[0]?.price?.toString() || '0';
});

const getCartItemPrice = computed(() => {
  return (card: CheckoutProduct) => card.price?.price.toString() || '0';
});

const { b } = useStyle('header-user-action');
</script>

<style scoped lang="scss">
$block: 'header-user-action';

.#{$block} {
  display: none;

  @include small-desktop {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  &__actions {
    position: relative;
  }

  &__icon-wrapper {
    position: relative;

    @include hover {
      .#{$block}__count {
        background-color: color(bluebell);
      }
    }
  }

  &__icon {
    cursor: pointer;
    display: block;
    width: 24px;
    height: 24px;
  }

  &__count {
    position: absolute;
    top: -8px;
    right: -8px;
    min-width: 20px;
    height: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 3px;
    border-radius: 4px;
    background-color: color(amethyst-purple);
    color: color(white);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
    transition: background-color 0.2s;
  }

  &__dropdown-user-profile {
    min-width: 350px;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    padding: 20px 25px;
    background-color: color(white);
    border-radius: 16px;
    box-shadow: 0 4px 13px 2px #3e00891c;
    cursor: default;

    &-description {
      font-size: 14px;
      font-weight: 400;
      color: color(dark-grey);

      > p {
        display: block;
        margin-bottom: 12px;
      }
    }
  }

  &__dropdown-user-profile-authorized {
    min-width: 265px;
    background-color: color(white);
    border-radius: 16px;
    box-shadow: 0 4px 13px 2px #3e00891c;
    overflow: hidden;
  }

  &__user-info {
    padding: 12px 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background-color: color(pale-lavender);
  }

  &__name {
    white-space: nowrap;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__sale {
    display: flex;
    align-items: center;
    gap: 8px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__list {
    display: flex;
    flex-direction: column;
  }

  &__list-item {
    text-decoration: none;
    padding: 11px 24px;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
    transition: background-color 0.2s;

    @include hover {
      background-color: color(lite-violet-low);
    }
  }

  &__logout {
    display: flex;
    align-items: center;
    gap: 8px;
    color: color(dark-grey);
    transition: color 0.2s;
    padding-bottom: 16px;

    @include hover {
      color: color(dark-violet);
    }
  }

  &__logout-icon {
    color: color(dark-grey);
  }

  &__favorites-dropdown,
  &__cart-dropdown {
    position: absolute;
    padding: 16px 24px;
    min-width: 360px;
    top: 0;
    right: -65px;
    z-index: 10001;
    background-color: color(white);
    border-radius: 16px;
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.1098039216);
    display: none;

    &-title {
      color: color(dark-violet);
      font-size: 20px;
      font-weight: 600;
      line-height: 130%;
    }

    &-info {
      margin-top: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    &-text {
      color: color(dark-grey);
      font-size: 16px;
      font-weight: 500;
      line-height: 140%;
      letter-spacing: 0.16px;
    }

    &-button {
      margin-top: 18px;
      width: 100%;
      height: 50px;
    }
  }

  &__is-heart {
    @include hover {
      .#{$block}__favorites-dropdown {
        display: block;
      }
    }
  }

  &__is-cart {
    @include hover {
      .#{$block}__cart-dropdown {
        display: block;
      }
    }
  }

  &__cards {
    margin-top: 4px;
    min-width: 360px;
    height: 390px;
    overflow-y: scroll;
  }

  &__button-to-store-wrapper {
    padding: 12px 0;
  }

  &__link {
    text-decoration: none;
  }

  &__button-to-store {
    width: 100%;
    height: 50px;
  }

  &__modal-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }
}
</style>
