<template>
  <div :class="b()">
    <h1 :class="b('title')">Цены и наличие в г. Москва</h1>

    <UiTabs
      v-model:active-tab-index="selectedTab"
      :class="b('tab')"
      usual-text
      :tabs="TABS"
    />

    <ButtonGeo v-if="isMap" :class="b('location')" />

    <div v-if="isMap" :class="b('map')">
      <ProductMap :selected-store="selectedStore" :markers="markers" />
    </div>

    <div v-else :class="b('list')">
      <ProductList
        :map-stores-info="markers || []"
        @select-address="selectAddress"
      />
    </div>

    <div :class="b('desktop')">
      <div :class="b('desktop-list')">
        <ProductList
          :map-stores-info="markers || []"
          @select-address="selectAddress"
        />
      </div>
      <div :class="b('desktop-map')">
        <ProductMap :markers="markers" :selected-store="selectedStore" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { ButtonGeo } from '~/shared/ui/ui-button/button-geo';
import { ProductMap } from '~/pages/product-id/components/map';
import { ProductList } from '~/pages/product-id/components/list';
import { useStyle } from '@/shared/lib/style';
import type { IStoreData } from '~/pages/product-id/components/list/model';

defineProps<{
  markers: IStoreData[];
  mapStoresInfo: IStoreData[];
}>();

type TabIndex = 0 | 1;
const TABS = ['На карте', 'Списком'] as const;

const selectedTab = ref<TabIndex>(0);
const selectedStore = ref<IStoreData | null>(null);
const isMap = computed(() => selectedTab.value === 0);

const selectAddress = (storeData: IStoreData) => {
  selectedStore.value = storeData;
};

const { b } = useStyle('product-map-section');
</script>

<style scoped lang="scss">
$block: 'product-map-section';

.#{$block} {
  margin-top: 32px;

  @include tablet {
    margin-top: 80px;
  }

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
    margin-top: 16px;

    @include tablet {
      display: none;
    }
  }

  &__location {
    margin-top: 12px;
  }

  &__map,
  &__list,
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
    }

    &-map {
      width: 100%;
      @include tablet {
        max-width: 867px;
      }
    }
  }
}
</style>
