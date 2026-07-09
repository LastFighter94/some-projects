<template>
  <div :class="b()">
    <div :class="b('info')">
      <h2>Wine Street</h2>

      <p>
        Магазин «WineStreet» предлагает широкий выбор алкоголя на все случаи
        жизни. Откройте для себя коллекционные напитки, дополните ужин
        изысканными вкусами, порадуйте друзей вкусными подарками и тёплой
        атмосферой праздника.
      </p>

      <NuxtLink
        :to="{ name: routerName.ABOUT_US }"
        :class="b('more-info-btn-desktop')"
      >
        <UiButton
          name="Подробнее о нас"
          :size="BtnSizes.Medium"
          :color="BtnColors.GhostLavender"
        />
      </NuxtLink>
    </div>
    <div :class="b('extra-info')">
      <div :class="b('extra-info-div')">
        <span> 50 000 позиций </span>

        <p>Широкий ассортимент алкоголя на любой вкус</p>
      </div>
      <div :class="b('extra-info-div')">
        <span> {{ storesCount }} магазинов </span>

        <p>В Москве, Санкт-Петербурге и Нижнем Новгороде</p>
      </div>
    </div>
    <div :class="b('view')">
      <UiMap
        :class="b('map-component', { loading: !isReadyMap })"
        map-height="100%"
        :markers="markers || []"
        :selected-item="null"
        @ready="mapReady"
        @marker-clicked="$emit('marker-clicked', $event)"
      />
    </div>

    <NuxtLink
      :to="{ name: routerName.ABOUT_US }"
      :class="b('more-info-btn-mobile')"
    >
      <UiButton
        name="Подробнее о нас"
        :size="BtnSizes.Expends"
        :color="BtnColors.GhostLavender"
      />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { UiMap } from '~/shared/ui/map';
import { type IStoreData } from '~/pages/product-id/components/list/model';
import { routerName } from '~/router';

const props = defineProps<{
  markers: IStoreData[];
  mapStoresInfo?: IStoreData[];
}>();

const isReadyMap = ref(false);

const mapReady = () => {
  isReadyMap.value = true;
};

const storesCount = computed(() => {
  return props.markers.length;
});

const { b } = useStyle('maps-block');
</script>

<style lang="scss">
$block: 'maps-block';

.#{$block} {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: repeat(3, auto);
  grid-template-areas:
    'info'
    'view'
    'extra-info';
  gap: 10px;
  font-family: Manrope, serif;
  margin: 20px 0 0 0;

  @include small-desktop {
    margin: 80px 0 0 0;
  }

  @include desktop {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    grid-template-areas:
      'info view'
      'extra-info view';
  }

  &__info {
    grid-area: info;
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-right: 0;

    @include desktop {
      margin-right: 48px;
    }

    > h2 {
      color: color('text-pr');
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */

      @include tablet {
        font-size: 36px;
        font-style: normal;
        font-weight: 700;
        line-height: 130%; /* 46.8px */
      }
    }

    > p {
      color: color('dark-grey');
      font-style: normal;
      font-weight: 500;
      line-height: 140%; /* 22.4px */
      letter-spacing: 0.16px;
      font-size: 14px;

      @include desktop {
        font-size: 16px;
      }
    }
  }

  &__more-info-btn-desktop {
    width: 240px;
    display: none;

    @include desktop {
      text-decoration: none;
      display: block;
    }
  }

  &__more-info-btn-mobile {
    text-decoration: none;
    display: block;

    @include desktop {
      display: none;
    }
  }

  &__extra-info {
    grid-area: extra-info;
    display: flex;
    gap: 12px;
    flex-direction: column;
    margin-right: 0;

    @include desktop {
      flex-direction: row;
      margin-right: 48px;
    }
  }

  &__extra-info-div {
    display: flex;
    padding: 10px 14px;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    flex: 1 0 0;
    border-radius: 16px;
    background: color('light-grey');

    @include desktop {
      padding: 20px 24px;
    }

    > span {
      color: color('amethyst-purple');
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 130%; /* 26px */

      @include desktop {
        font-size: 20px;
      }
    }

    > p {
      color: color('dark-grey');
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 140%; /* 22.4px */
      letter-spacing: 0.16px;

      @include desktop {
        font-size: 16px;
      }
    }
  }

  &__view {
    grid-area: view;
  }

  &__mock-map-image {
    border-radius: 16px;
    width: 100%;
    height: 100%;
  }
}
</style>
