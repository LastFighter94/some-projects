<template>
  <div :class="b()">
    <div :class="b('left-side')">
      <UiSearch
        :class="b('search')"
        :model-value="inputValue"
        placeholder="Поиск по адресу"
      />

      <ButtonGeo :class="b('btn-geo')" />

      <div
        :class="b('shop-addresses-list-wrapper', { center: isNothingFound })"
      >
        <template v-if="!isNothingFound">
          <ShopAddressesList v-for="i in 100" :key="i" />
        </template>

        <NothingFound v-if="isNothingFound" />
      </div>
    </div>

    <img :src="mockMap" alt="Карта магазинов" :class="b('image-map')" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { ButtonGeo } from '~/shared/ui/ui-button/button-geo';
import { ShopAddressesList } from '~/pages/shop-addresses/components/shop-addresses-list';
import { NothingFound } from '~/pages/shop-addresses/components/nothing-found';
import mockMap from '@/assets/images/map-example.png';

const { b } = useStyle('shop-addresses-content-desktop');

const isNothingFound = false;

const inputValue = ref('');
</script>

<style scoped lang="scss">
$block: 'shop-addresses-content-desktop';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  justify-content: space-between;

  &__left-side {
    width: 100%;
    padding-right: 20px;
    display: flex;
    flex-direction: column;
  }

  &__shop-addresses-list-wrapper {
    flex: 1 1 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;

    &--center {
      align-items: center;
      justify-content: center;
    }
  }

  &__btn-geo {
    margin-bottom: 14px;
    margin-top: 8px;
  }
}
</style>
