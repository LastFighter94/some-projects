<template>
  <div :class="b()">
    <div :class="b('info')">
      <h2 :class="b('title')">Wine Street</h2>
      <p :class="b('text')">
        Магазин «WineStreet» предлагает широкий выбор алкоголя на все случаи
        жизни. Откройте для себя коллекционные напитки, дополните ужин
        изысканными вкусами, порадуйте друзей вкусными подарками и тёплой
        атмосферой праздника.
      </p>
    </div>

    <NuxtLink :to="{ name: routerName.ABOUT_US }" :class="b('button')">
      <UiButton
        name="Подробнее о нас"
        :color="BtnColors.GhostLavender"
        :size="BtnSizes.ExpendsWithHeight"
      />
    </NuxtLink>

    <div :class="b('map')">
      <UiMap
        :class="b('map-component', { loading: !isReadyMap })"
        map-height="100%"
        :markers="markers || []"
        :selected-item="null"
        @ready="mapReady"
        @marker-clicked="$emit('marker-clicked', $event)"
      />
    </div>

    <div :class="b('stats')">
      <div :class="b('stats-item')">
        <p :class="b('stats-title')">50 000 позиций</p>
        <p :class="b('stats-text')">
          Широкий ассортимент алкоголя на любой вкус
        </p>
      </div>
      <div :class="b('stats-item')">
        <p :class="b('stats-title')">{{ storesCount }} {{ storesCountText }}</p>
        <p :class="b('stats-text')">
          В Москве, Санкт-Петербурге и Нижнем Новгороде
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { routerName } from '~/router';
import { UiMap } from '~/shared/ui/map';
import type { IStoreData } from '~/pages/product-id/components/list/model.ts';
import declensionOfNum from '~/shared/lib/declension-of-num.ts';

const props = defineProps<{
  markers: IStoreData[];
}>();

const isReadyMap = ref(false);

const mapReady = () => {
  isReadyMap.value = true;
};

const storesCount = computed(() => {
  return props.markers.length;
});

const storesCountText = computed(() =>
  declensionOfNum(storesCount.value, ['магазин', 'магазина', 'магазинов']),
);

const { b } = useStyle('feature-map-section');
</script>

<style scoped lang="scss">
$block: feature-map-section;

.#{$block} {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    'text'
    'map'
    'stats'
    'button';
  gap: 20px 30px;

  @include desktop {
    grid-template-areas:
      'text map'
      'button map'
      'stats map';
    grid-template-columns: 1fr 1fr;
  }

  @include over-desktop {
    gap: 0 48px;
  }

  &__info {
    grid-area: text;
    display: flex;
    flex-direction: column;
    row-gap: 16px;
  }

  &__title {
    @include font(h2);
  }

  &__text {
    color: color(dark-grey);

    @include font(bodyMed);

    @include desktop {
      max-width: 576px;
    }
  }

  &__button {
    grid-area: button;
    text-decoration: none;

    @include desktop {
      max-width: 240px;
    }
  }

  &__stats {
    display: grid;
    grid-template-columns: 1fr;
    grid-area: stats;
    gap: 8px;

    @include small-tablet {
      grid-template-columns: 1fr 1fr;
    }

    @include tablet {
      gap: 12px;
    }

    @include desktop {
      align-items: flex-end;
    }
  }

  &__stats-item {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 16px;
    background-color: color(light-grey);
    border-radius: 16px;

    @include tablet {
      gap: 8px;
      padding: 20px 24px;
    }
  }

  &__stats-title {
    color: color(amethyst-purple);

    @include font(h4);
  }

  &__stats-text {
    color: color(dark-grey);

    @include font(bodyMed);
  }

  &__map {
    grid-area: map;
    width: 100%;
    height: 280px;

    @include tablet {
      height: 330px;
    }

    @include desktop {
      max-width: 670px;
      height: 380px;
    }
  }
}
</style>
