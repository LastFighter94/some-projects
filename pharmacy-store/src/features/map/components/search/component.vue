<template>
  <div :class="b(true, { 'full-width-search': searchFullWidth })">
    <div :class="b('action', { 'secondary-action': secondaryView })">
      <div
        :class="b('action-block', { 'secondary-action-block': secondaryView })"
      >
        <MapAddressSearchInput
          v-model="search"
          :class="b({ 'secondary-input': secondaryView })"
          :hide-icon="secondaryView"
          :locations="locations"
          @select-address="onSelectAddress"
        />
      </div>
      <div v-if="!isFavoritePharmacyMap && withFilters" :class="b('filters')">
        <slot name="filters">
          <FormCheckbox
            :value="takeToday"
            :label="$t('product.map.favoriteMapWorkingNow')"
            @update:value="emitChangeTakeToday"
          />
          <FormCheckbox
            :value="aroundClock"
            :label="$t('product.map.favoriteMapWorking24Hour')"
            @update:value="emitChangeAroundClock"
          />
        </slot>
      </div>
      <MapSwitcher
        v-if="withSwitch"
        :model-value="value"
        :options="options"
        :styles="switcherStyle"
        @on-switch="emit(MapSwitcherEvents.onSwitch, $event)"
        @update:model-value="updateModelValue"
      />
    </div>
    <template v-if="isFavoritePharmacyMap && withFilters">
      <div :class="b('choose-favorite-filters')">
        <slot name="filters">
          <FormCheckbox
            :value="aroundClock"
            :label="$t('product.map.favoriteMapWorking24Hour')"
            @update:value="emitChangeAroundClock"
          />
          <FormCheckbox
            :value="takeToday"
            :label="$t('product.map.favoriteMapWorkingNow')"
            @update:value="emitChangeTakeToday"
          />
        </slot>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, defineEmits, PropType, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { DaDataSuggestionAnyType } from 'vue-dadata-3/dist/types';
import { useStyle } from '@/shared/lib/style';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { MapSwitcher } from '@/features/map/components/switcher';
import {
  MapSwitcherEvents,
  MapSwitcherType,
  IMapSwitcher,
  MapSwitcherStyles,
} from '@/features/map/components/switcher/model';
import { MapAddressSearchInput } from '@/features/map/address-search-input';
import { useCityStore } from '@/entities/city';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const cityStore = useCityStore();

const emit = defineEmits(Object.values(MapSwitcherEvents));

const props = defineProps({
  isFavoritePharmacyMap: {
    type: Boolean,
    default: false,
  },
  value: {
    type: String as PropType<MapSwitcherType>,
    required: true,
  },
  aroundClock: {
    type: Boolean,
    default: false,
  },
  takeToday: {
    type: Boolean,
    default: false,
  },
  withFilters: {
    type: Boolean,
    default: true,
  },
  searchView: {
    type: String,
    default: 'default',
  },
  switcherStyle: {
    type: String as PropType<MapSwitcherStyles>,
    default: MapSwitcherStyles.DEFAULT,
  },
  withSwitch: {
    type: Boolean,
    default: true,
  },
  searchFullWidth: {
    type: Boolean,
    default: false,
  },
});

const search = ref('');
const secondaryView = computed(() => {
  return props.searchView === 'secondary';
});

const options366: IMapSwitcher[] = [
  { text: 'Картой', value: 'map' },
  { text: 'Списком', value: 'list' },
];

const optionsGz: IMapSwitcher[] = [
  { text: 'Списком', value: 'list' },
  { text: 'На карте', value: 'map' },
];

const locations = computed(() => {
  return {
    count: 5,
    locations: cityStore.dadataRegions,
  };
});

const options = ref<IMapSwitcher[]>(isDefaultTheme ? options366 : optionsGz);

const { b } = useStyle('product-map-search');

function updateModelValue(value: MapSwitcherType) {
  emit(MapSwitcherEvents.updateValue, value);
}

function emitChangeTakeToday(value: boolean) {
  emit(MapSwitcherEvents.updateTakeToday, value);
}

function emitChangeAroundClock(value: boolean) {
  emit(MapSwitcherEvents.updateAroundClock, value);
}

function onSelectAddress(item: DaDataSuggestionAnyType) {
  emit(MapSwitcherEvents.selectAddress, item);
}
</script>

<style scoped lang="scss">
$block: product-map-search;

.#{$block} {
  width: 100%;
  &__action {
    display: flex;
    flex-direction: column;
    padding: 0 16px;

    &--secondary-action {
      padding: 0;
      justify-content: space-between;

      @include tablet {
        margin: 28px 38px 38px 38px;
      }
    }

    @include tablet {
      flex-direction: row;
      align-items: center;
      padding: 0;
      gap: 10px;
    }

    :deep(.ui-input__inner-search-icon) {
      position: absolute;
      right: 8px;
      width: 20px;
      height: 20px;
      transform: rotate(90deg);

      @include tablet {
        position: static;
        transform: rotate(0);
        width: 24px;
        height: 24px;
      }
    }
  }

  &__action-block {
    display: flex;
    width: 100%;
    max-width: 800px;

    &--secondary-action-block {
      max-width: none;
    }
  }

  &__filters {
    margin-top: 20px;
    @include tablet {
      margin-top: 0;
      width: 100%;
    }

    :deep(.ui-checkbox__icon) {
      margin-top: 0;
    }
  }
}

.#{$block}--full-width-search {
  .#{$block} {
    &__action {
      flex-wrap: wrap;
    }

    &__filters {
      margin: 14px 0 0 0;
    }

    &__action-block {
      max-width: none;
      min-width: 100%;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__choose-favorite-filters {
      display: flex;
      gap: 10px;
      margin-top: 20px;
      margin-left: 16px;
      @include tablet {
        margin-left: 0;
      }
    }

    &__action {
      padding: 0;
    }

    &__filters,
    &__action-block {
      padding: 0 16px;

      @include small-desktop {
        padding: 0;
      }
    }

    &__action-block {
      :deep(.ui-input__inner) {
        height: 38px;
        border: 1.5px solid color(grey-silver);

        @include tablet {
          height: 44px;
          max-width: 660px;
          width: 100%;
          border: 1px solid color(grey-silver);
        }
      }

      :deep(.ui-input) {
        margin-right: -2px;
      }
    }

    &__filters {
      display: flex;
      align-items: center;
      gap: 12px;

      :deep(.ui-checkbox) {
        background: color(grey-concrete);
        padding: 4px 8px;
        font-size: 14px;
        line-height: 20px;
        width: max-content;

        @include small-tablet {
          width: 100%;
        }

        @include tablet {
          max-width: 230px;
        }

        @include desktop {
          background: none;
          padding: 0;
          width: max-content;
        }
      }

      @include tablet {
        align-items: start;
        flex-direction: column;
        gap: 8px;
      }

      @include desktop {
        align-items: center;
        flex-direction: row;
        gap: 12px;
      }
    }
  }
}

.#{$block}--theme--366 {
  :deep(.ui-checkbox) {
    align-items: center;
  }
  .#{$block} {
    &__filters {
      display: flex;
      align-items: center;
      gap: 12px;

      @include tablet {
        gap: 20px;
      }
    }

    &__action {
      padding: 0;
    }

    &__action-block {
      :deep(.ui-input__inner) {
        border: 2px solid color(grey-whisper);

        @include tablet {
          border: 1px solid color(grey-dark-silver);
        }
      }
    }

    &__filters,
    &__action-block {
      padding: 0 16px;

      @include small-desktop {
        padding: 0;
      }
    }
  }
}
</style>
