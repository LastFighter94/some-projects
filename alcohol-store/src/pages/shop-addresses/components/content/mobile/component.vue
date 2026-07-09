<template>
  <div :class="b()">
    <UiTabs
      v-model:active-tab-index="selectedTab"
      :class="b('tab')"
      usual-text
      :tabs="TABS"
    />

    <template v-if="selectedTab === 1">
      <UiSearch
        :class="b('search')"
        :model-value="inputValue"
        placeholder="Поиск по адресу"
      />

      <div
        :class="b('shop-addresses-list-wrapper', { center: isNothingFound })"
      >
        <template v-if="!isNothingFound">
          <ShopAddressesList v-for="i in 10" :key="i" />
        </template>

        <NothingFound v-if="isNothingFound" />
      </div>
    </template>

    <template v-else>
      <ButtonGeo :class="b('btn-geo')" />

      <img :src="mockMap" alt="Карта магазинов" :class="b('image-map')" />
    </template>

    <MobilePopupInfo
      v-if="isShowPopupInfo"
      @close="() => (isShowPopupInfo = false)"
    >
      <template #content>
        <div :class="b('description')">
          <p>
            <b>Красное&Белое</b>
          </p>
          <p>ул. Симонова, д. 256, лит. А</p>
          <p>Ежедневно 9:00–18:00</p>
          <UiButton
            :size="BtnSizes.Expends"
            name="Подробнее"
            :color="BtnColors.AmethystPurple"
          />
        </div>
      </template>
    </MobilePopupInfo>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { ButtonGeo } from '~/shared/ui/ui-button/button-geo';
import { ShopAddressesList } from '~/pages/shop-addresses/components/shop-addresses-list';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { NothingFound } from '~/pages/shop-addresses/components/nothing-found';
import mockMap from '~/assets/images/map-example-mobile.png';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { MobilePopupInfo } from '~/features/mobile-popup-info';
import { UiButton } from '~/shared/ui/ui-button/button';

type TabIndex = 0 | 1;
const TABS = ['На карте', 'Списком'] as const;

const selectedTab = ref<TabIndex>(0);

const inputValue = ref('');

const isNothingFound = true;

const isShowPopupInfo = ref<boolean>(true);

const { b } = useStyle('shop-addresses-content-mobile');
</script>

<style scoped lang="scss">
$block: 'shop-addresses-content-mobile';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;

  &__search,
  &__btn-geo {
    margin: 14px 0;
  }

  &__shop-addresses-list-wrapper {
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    height: 400px;
    align-items: center;
    justify-content: center;

    &--center {
      align-items: center;
      justify-content: center;
    }
  }

  &__image-map {
    border-radius: 16px;
  }

  &__description {
    width: 100%;
    background-color: color('white');
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */

    > p {
      display: block;
      margin-bottom: 12px;
    }
  }
}
</style>
