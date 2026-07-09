<template>
  <div :class="b(true)">
    <ModalDialog
      :show="show"
      title="Выбор города"
      :is-fullscreen="{ mobile: true }"
      :offset="ModalDialogOffset.medium"
      max-width="calc(100vw - 100px)"
      min-height="calc(100dvh - 150px)"
      max-height="calc(100dvh - 150px)"
      @update:show="emitUpdateShow"
    >
      <template #content>
        <div :class="b('main-cnt')">
          <div :class="b('regions')">
            <div :class="b('subtitle')">Регионы:</div>

            <div
              v-for="region in regionOptions"
              :key="region.value"
              :class="b('link-bold')"
              @mouseover="onOverRegion(region.value)"
              @click="selectRegion(region.value)"
            >
              {{ region.label }}
            </div>
          </div>
          <div :class="b('inner-cnt')">
            <!-- Версия для мобилки и планшета -->
            <div :class="b('select')">
              <FormSelect
                v-model:value="selectedRegion"
                :options="regionOptions"
                :size="FormSelectSize.small"
                :view="
                  isGzTheme ? FormSelectView.clean : FormSelectView.primary
                "
                :dropdown-width="250"
                :round-border="!isGzTheme"
              />
            </div>

            <div :class="b('items-mobile')">
              <div :class="b('subtitle')">Города и населенные пункты:</div>

              <div
                v-for="letterCity in letterCities"
                :key="letterCity.letter"
                :class="b('row')"
              >
                <div :class="b('letter')">
                  {{ letterCity.letter }}
                </div>
                <div :class="b('citites')">
                  <div
                    v-for="city in letterCity.cities"
                    :key="city.cityId"
                    :class="b('link')"
                    @click="selectCity(city.cityId)"
                  >
                    {{ city.name }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Версия для десктопа -->
            <div :class="b('desktop-cnt')">
              <div :class="b('citites')">
                <div :class="b('subtitle')">Города и населенные пункты:</div>

                <div :class="b('pc-columns')">
                  <div
                    v-for="(cities, index) in cityColumns"
                    :key="index"
                    :class="b('column')"
                  >
                    <div :class="b('citites')">
                      <div
                        v-for="city in cities"
                        :key="city.cityId"
                        :class="b('link')"
                        @click="selectCity(city.cityId)"
                      >
                        {{ city.name }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRuntimeConfig, useRoute, useRouter } from 'nuxt/app';
import { RouteLocationNormalizedLoaded, Router } from 'vue-router';
import { useStyle } from '@/shared/lib/style';
import {
  FormSelect,
  FormSelectSize,
  FormSelectView,
} from '@/shared/ui/form/select';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { ModalDialogOffset } from '@/shared/ui/modal/dialog/model.ts';
import { useCityStore, City } from '@/entities/city';
import { RegionModalLetterCities } from '@/features/city/select-region-modal/model.ts';
import { formUrlWithCity, routerName } from '@/router';

const emit = defineEmits(['update:show']);

defineProps({
  /**
   * v-model:show
   */
  show: {
    type: Boolean,
    default: false,
  },
});

const cityStore = useCityStore();

const router: Router = useRouter();
const route: RouteLocationNormalizedLoaded = useRoute();

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const { b } = useStyle('header-region-modal');

onMounted(() => {
  if (cityStore.activeRegion) {
    selectedRegion.value = cityStore.activeRegion.regionId;
  }
});

const regionOptions = computed(() => {
  return cityStore.regionCityList.map((region) => ({
    label: region.name,
    value: region.regionId,
  }));
});

const selectedRegion = ref(regionOptions.value[0]?.value);

// города по буквам
const letterCities = computed<Array<RegionModalLetterCities>>(() => {
  const region = cityStore.regionCityList.find(
    (reg) => reg.regionId === selectedRegion.value,
  );

  if (!region) {
    return [];
  }

  const list = region.cities || [];
  const lettersList: Array<RegionModalLetterCities> = [];

  list.forEach((city) => {
    const letter = String(city.name[0]).toUpperCase();
    let index = lettersList.findIndex((lt) => lt.letter === letter);

    if (index < 0) {
      lettersList.push({
        letter,
        cities: [],
      });

      index = lettersList.length - 1;
    }

    lettersList[index]?.cities?.push(city);
  });

  return lettersList;
});

// города по колонкам для пк
const cityColumns = computed<Array<Array<City>>>(() => {
  const region = cityStore.regionCityList.find(
    (reg) => reg.regionId === selectedRegion.value,
  );

  if (!region) {
    return [];
  }

  const columns = 4;
  const columnsData: Array<Array<City>> = [];
  const listCities = region.cities || [];
  const itemsPerColum = Math.ceil(listCities.length / columns);
  let currentIndex = 0;
  let currentCount = 1;

  listCities.forEach((city) => {
    if (currentCount > itemsPerColum) {
      currentIndex += 1;
      currentCount = 1;
    }

    if (!columnsData[currentIndex]) {
      columnsData[currentIndex] = [];
    }

    columnsData[currentIndex].push(city);

    currentCount += 1;
  });

  return columnsData;
});

function onOverRegion(regionId: string) {
  selectedRegion.value = regionId;
}

function selectRegion(regionId: string) {
  const region = cityStore.regionCityList.find(
    (reg) => reg.regionId === regionId,
  );

  if (!region) {
    return;
  }

  cityStore.setActiveRegionCity(region, null, true);
  replaceUrl();
}

function selectCity(cityId: string) {
  const region = cityStore.regionCityList.find(
    (reg) => reg.regionId === selectedRegion.value,
  );

  if (!region) {
    return;
  }

  const city = region.cities.find((cit) => cit.cityId === cityId);

  if (!city) {
    return;
  }

  cityStore.setActiveRegionCity({ ...region }, { ...city }, true);
  replaceUrl();
}

function replaceUrl() {
  const name = route.name as routerName;
  const params = { ...(route.params || {}) };

  // удалим старый префикс города
  delete params.city;

  router.replace(formUrlWithCity(name, params));

  setTimeout(() => {
    window.open(window.location.href, '_self');
  }, 400);
}

function emitUpdateShow(value: boolean) {
  emit('update:show', value);
}
</script>

<style scoped lang="scss">
$block: header-region-modal;

.#{$block} {
  position: relative;

  &__main-cnt {
    @include tablet {
      display: grid;
      grid-template-columns: 200px 1fr;
    }

    @include desktop {
      grid-template-columns: 300px 1fr;
    }
  }

  &__regions {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__items-desktop {
    display: none;

    @include tablet {
      display: grid;
      grid-template-columns: 25% auto;
    }
  }

  &__desktop-cnt {
    display: none;

    @include desktop {
      display: block;
    }
  }

  &__subtitle {
    color: #797979;
    margin-bottom: 10px;
    display: none;

    @include tablet {
      display: block;
    }

    @include desktop {
      margin-bottom: 20px;
    }
  }

  &__link-bold {
    font-weight: 700;
    display: block;
    color: color('primary');
    text-decoration: none;
    margin-bottom: 8px;

    @include hover {
      color: color('secondary');
    }

    @include desktop {
      margin-bottom: 12px;
    }
  }

  &__items-mobile {
    @include desktop {
      display: none;
    }
  }

  &__select {
    width: 240px;
    margin-bottom: 16px;

    @include tablet {
      display: none;
    }
  }

  &__row {
    border-bottom: 1px solid #dcdcdc;
    padding: 10px 0;
    display: grid;
    grid-template-columns: 35px 1fr;
  }

  &__letter {
    background-color: #dcdcdc;
    border-radius: 25px;
    width: 25px;
    height: 25px;
    font-weight: 700;
    color: #797979;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__citites {
    display: grid;
    grid-template-columns: 1fr 1fr;

    @include tablet {
      grid-template-columns: 1fr;
    }
  }

  &__link {
    color: color('primary');
    text-decoration: none;
    margin-bottom: 6px;

    @include hover {
      color: color('secondary');
    }

    @include desktop {
      margin-bottom: 10px;
    }
  }

  &__pc-columns {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
