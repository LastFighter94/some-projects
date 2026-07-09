<template>
  <UserLayout :page-title="$t('menu.favorite')">
    <div :class="b(true)">
      <FormSelect
        v-if="!isLoading"
        v-model:value="selectedItem"
        :options="menuItems"
        :size="FormSelectSize.medium"
        :view="FormSelectView.primary"
        :dropdown-width="205"
        :round-border="!isGzTheme"
        :class="b('select')"
      />

      <div
        v-if="(isGzTheme && favoriteItems.length) || !isGzTheme"
        :class="b('title')"
      >
        Избранное
      </div>

      <div v-if="isLoading" :class="b('spinner')">
        <UiSpinLoader :size="80" />
      </div>

      <div :class="b('cards')">
        <ProductCardSmallTile
          v-for="item in favoriteItems"
          :key="item.id"
          :class="b('card')"
          v-bind="{
            ...item,
            isCheckoutRecommended: false,
          }"
          can-delete
          @delete="onDelete"
        />
      </div>

      <template v-if="!isLoading && !favoriteItems.length">
        <UiIcon
          v-if="isGzTheme"
          :name="IconName.STAR"
          type="solid"
          width="68"
          height="63"
          :class="b('star')"
        />

        <div :class="b('subtitle')">
          {{
            isGzTheme
              ? 'В избранном пока ничего нет'
              : 'В списке избранных нет ни одного товара'
          }}
        </div>

        <div v-if="isGzTheme" :class="b('hint')">
          Нажмите ☆ на странице товара или в каталоге и товар появится здесь
        </div>
        <div :class="b('button-block')">
          <FormButton
            :class="b('button')"
            :block="true"
            :size="isGzTheme ? ButtonSize.LARGE : ButtonSize.MEDIUM"
            @click="onClickCatalog"
          >
            {{ isGzTheme ? 'Открыть каталог' : 'На главную страницу' }}
          </FormButton>
        </div>
      </template>
    </div>
  </UserLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRuntimeConfig, navigateTo } from 'nuxt/app';
import { RouteLocationNamedRaw } from 'vue-router';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import {
  FormSelect,
  FormSelectOption,
  FormSelectSize,
  FormSelectView,
} from '@/shared/ui/form/select';
import { ProductCardSmallTile, ProductCardData } from '@/features/product/card';
import { productApi } from '@/entities/product';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { THEME } from '@/shared/lib/theme';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { routerPath } from '@/router';
import { useFavoriteStore } from '@/entities/favorite/store';
import { UserLayout } from '@/features/user/layout';
import { GtmTypesSectionNames } from '@/features/analytics/gtm';

const favoriteStore = useFavoriteStore();

const {
  public: { isGzTheme, theme },
} = useRuntimeConfig();

const selectedItem = ref('favorites');
const isLoading = ref(true);
const favoriteItems = ref<ProductCardData[]>([]);

const menuItems = ref<FormSelectOption[]>([
  {
    label: 'Личный кабинет',
    value: 'lk',
  },
  {
    label: 'Избранное',
    value: 'favorites',
  },
  {
    label: 'Войти',
    value: 'auth',
  },
  {
    label: 'Регистрация',
    value: 'register',
  },
  {
    label: 'Корзина',
    value: 'cart',
  },
]);

function onDelete(url: string) {
  const index = favoriteItems.value.findIndex(
    (item) => (item.link as RouteLocationNamedRaw)?.params?.id === url,
  );

  if (index !== -1) {
    favoriteItems.value.splice(index, 1);
    favoriteStore.toggleFavorite(url);
  }
}

function onClickCatalog() {
  if (isGzTheme) {
    navigateTo(routerPath.categoryId({ id: 'lekarstva' }));
  } else {
    navigateTo(routerPath.index());
  }
}

onMounted(async () => {
  await favoriteStore.waitInitializeStore();

  try {
    isLoading.value = true;
    const { productIds, bundleIds } = favoriteStore.favoriteItems;

    if (productIds.length || bundleIds.length) {
      favoriteItems.value = await productApi.getProductByUrls(
        productIds.concat(bundleIds),
        theme as THEME,
        GtmTypesSectionNames.FAVORITE,
      );
    }
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});

const { b } = useStyle('favorites');
</script>

<style lang="scss" scoped>
$block: favorites;

.#{$block} {
  display: flex;
  flex-direction: column;

  @include tablet {
    padding-top: 20px;
  }

  &__select {
    margin-bottom: 24px;

    @include tablet {
      display: none;
    }
  }

  &__button {
    padding: 20px 0;
    width: max-content;
    margin-bottom: 50px;
  }

  &__spinner {
    display: flex;
    justify-content: center;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__star {
      margin: 20px auto;
      color: color('primary');
    }

    &__title {
      padding: 20px 24px;
      font-size: 24px;
      font-weight: 500;
      border-bottom: 1px solid color('grey-concrete');
    }

    &__subtitle {
      @include fontH4;
      margin-bottom: 10px;
      text-align: center;

      @include tablet {
        @include fontMedH1Little;
        line-height: 44px;
      }
    }

    &__hint {
      text-align: center;
      margin-bottom: 20px;
    }

    &__button-block {
      display: flex;
      justify-content: center;
    }

    &__button {
      width: max-content;
      border-radius: unset;

      @include hover {
        background-color: #e84c04;
      }
    }

    &__cards {
      display: grid;
      grid-template-columns: repeat(1, 1fr);

      @include tablet {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    &__card {
      border-right: 1px solid color('grey-concrete');
      transition: 0.4s ease;

      &:hover {
        box-shadow: 0 14px 25px rgba(0, 0, 0, 0.16);
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      font-size: 20px;
      margin-bottom: 35px;
      font-weight: 500;
    }

    &__subtitle {
      font-size: 16px;
      font-weight: 700;
      margin-bottom: 20px;
    }

    &__cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);

      @include tablet {
        grid-template-columns: repeat(5, 1fr);
        gap: 20px;
      }
    }

    &__button {
      @include hover {
        color: color(secondary);
      }
    }
  }
}
</style>
