<template>
  <div :class="b()">
    <UiTabs
      v-model:active-tab-index="selectedTab"
      :class="b('tab')"
      usual-text
      :tabs="TABS"
    />

    <ProductMapSectionOrderRegisterTitle :class="b('mobile-title')" />

    <div
      v-if="orderRegistrationStore.isShopInfoShow"
      :class="b('mobile-shop-info-wrapper')"
    >
      <OrderRegisterShopInfo />

      <div :class="b('take-here-block')">
        <UiButton
          :size="BtnSizes.Expends"
          type="button"
          :name="'Заберу здесь'"
          :color="BtnColors.AmethystPurple"
        />
      </div>
    </div>

    <template v-else>
      <div v-if="isMap">
        <ButtonGeo :class="b('location')" />

        <ProductMap :class="b('map')" />
      </div>

      <ProductList v-else :class="b('list')" />
    </template>

    <div :class="b('desktop')">
      <div
        v-if="!orderRegistrationStore.isShopInfoShow"
        :class="b('desktop-list')"
      >
        <ProductMapSectionOrderRegisterTitle />
        <ProductList :no-overflow="true" />
      </div>
      <div v-else :class="b('shop-info-desktop-block')">
        <BackStep :name="'Назад'" :no-margin="true" />
        <OrderRegisterShopInfo :class="b('desktop-list')" />
      </div>

      <ProductMap :class="b('desktop-map')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { ButtonGeo } from '~/shared/ui/ui-button/button-geo';
import { ProductMap } from '~/pages/product-id/components/map';
import { ProductList } from '~/pages/product-id/components/list';
import { OrderRegisterShopInfo } from '~/pages/order-registration/map-section/components/shop-info';
import { ProductMapSectionOrderRegisterTitle } from '~/pages/order-registration/map-section/components/title';
import { useStyle } from '@/shared/lib/style';
import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BackStep } from '~/features/back-step';

type TabIndex = 0 | 1;
const TABS = ['На карте', 'Списком'] as const;

const selectedTab = ref<TabIndex>(0);

const isMap = computed(() => selectedTab.value === 0);

const { b } = useStyle('product-map-section');

const orderRegistrationStore = useOrderRegistrationStore();
</script>

<style scoped lang="scss">
$block: 'product-map-section';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__tab {
    margin: 16px 0;

    @include tablet {
      display: none;
    }
  }

  &__location {
    margin-top: 12px;
  }

  &__map,
  &__list,
  &__mobile-title,
  &__location {
    @include tablet {
      display: none;
    }
  }

  &__desktop {
    display: none;

    @include tablet {
      display: flex;
      justify-content: space-between;
      gap: 20px;
    }

    &-list {
      min-width: 440px;
      overflow: auto;
      height: 500px;
      margin-top: 28px;
    }

    &-map {
      @include tablet {
        max-width: 867px;
      }
    }
  }

  &__shop-info-desktop-block {
    display: flex;
    flex-direction: column;
  }

  &__mobile-shop-info-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 4000000;
    padding: 0 16px;
    background-color: color('white');
    overflow-y: auto;
    overflow-x: hidden;
    max-height: calc(100vh - 117px);
    display: flex;

    @include tablet {
      display: none;
    }
  }

  &__take-here-block {
    position: fixed;
    bottom: 0;
    width: 100%;
    left: 0;
    padding: 24px 24px 48px;
    background: color('white');
    border-top: 1px solid color('low-grey');
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 16px;
  }
}
</style>
