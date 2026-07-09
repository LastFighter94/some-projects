<template>
  <div :class="b(true)">
    <div :class="b('action')">
      <div :class="b('action-block')">
        <MapAddressSearchInput
          v-model="search"
          :placeholder="placeholder"
          :locations="locations"
          @select-address="onSelectAddress"
        />
      </div>
      <div :class="b('filters')">
        <FormCheckbox
          :value="takeToday"
          label="Работает сейчас"
          @update:value="emitChangeTakeToday"
        />
        <FormCheckbox
          :value="aroundClock"
          label="Круглосуточно"
          @update:value="emitChangeAroundClock"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineEmits, ref } from 'vue';
import { DaDataSuggestionAnyType } from 'vue-dadata-3/dist/types';
import { useStyle } from '@/shared/lib/style';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { MapSwitcherEvents } from '@/features/map/components/switcher/model';
import { MapAddressSearchInput } from '@/features/map/address-search-input';
import { useCityStore } from '@/entities/city';

const emit = defineEmits(Object.values(MapSwitcherEvents));

defineProps({
  aroundClock: {
    type: Boolean,
    default: false,
  },
  takeToday: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: 'Адрес или метро',
  },
});

const cityStore = useCityStore();

const search = ref('');

const locations = computed(() => {
  return {
    locations: cityStore.dadataRegions,
  };
});

function emitChangeTakeToday(value: boolean) {
  emit(MapSwitcherEvents.updateTakeToday, value);
}
function emitChangeAroundClock(value: boolean) {
  emit(MapSwitcherEvents.updateAroundClock, value);
}
function onSelectAddress(item: DaDataSuggestionAnyType) {
  emit(MapSwitcherEvents.selectAddress, item);
}

const { b } = useStyle('map-search');
</script>

<style scoped lang="scss">
$block: map-search;

.#{$block} {
  width: 100%;
  &__action {
    display: flex;
    flex-direction: column;
    padding: 0 16px;

    @include tablet {
      align-items: center;
      padding: 0;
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
  }

  &__filters {
    margin-top: 20px;
    @include tablet {
      margin-left: 20px;
      margin-top: 0;
      width: 100%;
    }

    :deep(.ui-checkbox__icon) {
      margin-top: 0;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__action {
      padding: 0;

      @include tablet {
        flex-direction: row;
      }
    }

    &__filters,
    &__action-block {
      padding: 0 16px;

      @include small-desktop {
        padding: 0;
      }
    }

    &__action-block {
      max-width: 800px;

      :deep(.ui-input__inner) {
        height: 38px;
        border: 1.5px solid color(grey-silver);

        @include tablet {
          height: 44px;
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
    &__action {
      padding-bottom: 20px;
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        flex-direction: column;
      }
    }

    &__filters {
      display: flex;
      align-items: center;
      gap: 12px;

      @include tablet {
        gap: 20px;
      }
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

    &__filters {
      margin: 16px 0 0 0;
    }
  }
}
</style>
