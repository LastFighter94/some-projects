<template>
  <div :class="b()">
    <div :class="b('head')">
      <p :class="b('title')">Магазины</p>
      <UiButton
        :class="b('button-desktop')"
        name="Смотреть все магазины"
        :size="BtnSizes.VerySlim"
        :color="BtnColors.GhostLavender"
      />
    </div>
    <p :class="b('text')">
      У нас есть больше 40 партнерских точек по всей России, откуда вы можете
      забрать свой заказ
    </p>
    <div :class="b('map')">
      <UiMap
        :class="b('map-component', { loading: !isReadyMap })"
        map-height="100%"
        :markers="serverData || []"
        :selected-item="null"
        @ready="mapReady"
        @marker-clicked="$emit('marker-clicked', $event)"
      >
        <template #popup="{ marker }">
          <MapPopup :marker="marker" />
        </template>
      </UiMap>
    </div>
    <UiButton
      :class="b('button-mobile')"
      name="Смотреть все магазины"
      :size="BtnSizes.VerySlim"
      :color="BtnColors.GhostLavender"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { storesApi } from '~/entities/stores';
import { type ILocalStore } from '~/entities/stores/model';
import { mapLocalStoresToStoreData } from '~/entities/stores/model/mappers';
import { MapPopup } from '~/pages/about-us/components/map-popup';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { UiMap } from '~/shared/ui/map';
import { useStyle } from '~/shared/lib/style';

const { data } = await useAsyncData<ILocalStore[]>('getStores', () =>
  storesApi.getStores(),
);

const serverData = computed(() => mapLocalStoresToStoreData(data.value));

const isReadyMap = ref(false);

const mapReady = () => {
  isReadyMap.value = true;
};
const { b } = useStyle('about-us-map-section');
</script>

<style scoped lang="scss">
$block: 'about-us-map-section';

.#{$block} {
  margin-top: 40px;

  @include small-desktop {
    margin-top: 80px;
  }

  &__head {
    @include small-desktop {
      display: flex;
      justify-content: space-between;
    }
  }

  &__button-desktop {
    display: none;

    @include small-desktop {
      display: block;
      width: 244px;
      height: 50px;
    }
  }

  &__button-mobile {
    margin-top: 20px;
    width: 100%;
    height: 46px;
    @include small-desktop {
      display: none;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    width: 100%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
      max-width: 576px;
    }
  }

  &__map {
    height: 450px;
    margin-top: 20px;

    @include small-desktop {
      margin-top: 28px;
      height: 420px;
    }
  }
}
</style>
