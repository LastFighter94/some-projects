<template>
  <div :class="b()">
    <p :class="b('title')">Выберите город</p>
    <p :class="b('text')">
      От выбранного города зависят цены и наличие товаров
    </p>

    <UiSearch
      :class="b('search')"
      :model-value="search"
      placeholder="Введите название города"
      @update:model-value="onChangeSearch"
    />

    <ul v-if="search" :class="b('search-result')">
      <template v-if="searchResult.length">
        <li
          v-for="city in searchResult"
          :key="city.cityId"
          :class="b('found-city')"
          @click="onSelectCityFromSearch(city)"
          v-html="city.highlightedName"
        />
      </template>
      <li v-else>К сожалению, здесь пока нет наших магазинов</li>
    </ul>

    <div v-else :class="b('list')">
      <div v-for="(group, idx) in cities" :key="idx" :class="b('group')">
        <p :class="b('letter')">
          {{ group.letter }}
        </p>

        <ul :class="b('city-block')">
          <li
            v-for="city in group.cities"
            :key="city.cityId"
            :class="
              b('city', {
                accent: city.cityId === cityStore.activeCity?.cityId,
              })
            "
            @click="onSelectCity(city)"
          >
            {{ city.name }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiSearch } from '~/shared/ui/ui-input/search';
import { useStyle } from '~/shared/lib/style';
import { type City, type Region, useCityStore } from '~/entities/city';
import type {
  CityAlphabetGroup,
  CityRegionPair,
  CitySearchResult,
} from './model.ts';
import { useCitySearch } from './composables/use-city-search.ts';

const { b } = useStyle('select-country-modal');

const cityStore = useCityStore();

const cities = computed<CityAlphabetGroup[]>(() =>
  groupCitiesByAlphabet(cityStore.regionCityList),
);
const cityRegionPairs = computed<CityRegionPair[]>(() =>
  buildCityRegionPairs(cityStore.regionCityList),
);

const { search, searchResult, onChangeSearch } = useCitySearch(cities.value);

function groupCitiesByAlphabet(regions: Region[]): CityAlphabetGroup[] {
  const groups = regions.reduce((acc: Record<string, City[]>, { cities }) => {
    cities.forEach((city) => {
      const firstLetter = city.name.trim()[0].toUpperCase();

      if (!acc[firstLetter]) {
        acc[firstLetter] = [];
      }

      acc[firstLetter].push(city);
    });

    return acc;
  }, {});

  return Object.keys(groups)
    .sort((a, b) => a.localeCompare(b, 'ru'))
    .map((letter) => ({
      letter,
      cities: groups[letter].sort((a, b) => a.name.localeCompare(b.name, 'ru')),
    }));
}

function buildCityRegionPairs(regions: Region[]): CityRegionPair[] {
  return regions.flatMap((region) =>
    region.cities.map((city) => ({ city, region })),
  );
}

function onSelectCityFromSearch({
  highlightedName,
  ...city
}: CitySearchResult) {
  onSelectCity(city);
}

function onSelectCity(city: City) {
  if (city.cityId === cityStore.activeCity?.cityId) return;

  saveRegionAndCity(city);
  cityRedirect(city.prefix);
}

function saveRegionAndCity(city: City) {
  const pair = cityRegionPairs.value.find((p) => p.city.cityId === city.cityId);

  cityStore.setActiveRegionCity(pair?.region || null, city, true);
}

function cityRedirect(cityPrefix?: string) {
  const url = new URL(window.location.href);
  const parts = url.hostname.split('.');

  if (
    cityRegionPairs.value.some((p) => p.city.prefix?.toLowerCase() === parts[0])
  ) {
    if (cityPrefix) {
      parts[0] = cityPrefix;
    } else {
      parts.shift();
    }
  } else if (cityPrefix) {
    parts.unshift(cityPrefix);
  }

  url.hostname = parts.join('.');
  window.location.href = url.toString();
}
</script>

<style scoped lang="scss">
$block: 'select-country-modal';

.#{$block} {
  width: 100%;

  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 130%;
  }

  &__search {
    margin-top: 20px;
  }

  &__list {
    margin-top: 21px;

    @include small-desktop {
      margin-top: 23px;
      column-count: 3;
      column-gap: 40px;
    }
  }

  &__group {
    break-inside: avoid;
    margin-bottom: 20px;

    @include small-desktop {
      margin-left: 33px;
      margin-bottom: 14px;
      position: relative;
      display: flex;
    }

    &:nth-of-type(1) {
      margin-top: 21px;

      @include small-desktop {
        margin-top: 0;
      }
    }
  }

  &__letter {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 700;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
      position: absolute;
      top: 3px;
      left: -32px;
    }
  }

  &__city-block {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0;
    list-style: none;

    @include small-desktop {
      padding: unset;
    }
  }

  &__city {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    margin-top: 3px;
    cursor: pointer;

    @include small-desktop {
      margin-left: -10px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }

    &:hover {
      color: color(bluebell);
      transition: color 0.2s ease;
    }

    &--accent {
      color: color(amethyst-purple);
      font-weight: 700;
    }
  }

  &__search-result {
    list-style: none;
    padding: 0;
    margin-top: 21px;
    color: color(text-sc-two);

    @include small-desktop {
      margin-top: 23px;
    }
  }

  &__found-city {
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    padding: 8px 0;
    cursor: pointer;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
      padding: 6px 0;
    }

    &:deep(span) {
      color: color(dark-violet);
    }

    &:hover,
    &:hover:deep(span) {
      color: color(bluebell);
    }
  }
}
</style>
