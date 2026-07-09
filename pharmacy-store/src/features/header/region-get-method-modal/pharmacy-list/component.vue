<template>
  <ul :class="b(true)">
    <li v-if="title" :class="b('sub-title')">
      {{ title }}
    </li>
    <li
      v-for="(pharmacy, key) in storesList"
      :key="key"
      :class="b('pharmacy-item')"
      @click="onPharmacyClicked(pharmacy)"
    >
      <div :class="b('pharmacy-inner')">
        <p :class="b('address')">{{ pharmacy.address }}</p>
        <template v-if="pharmacy.metros?.length">
          <div
            v-for="metro in pharmacy.metros"
            :key="metro.name"
            :class="b('metro')"
          >
            <span
              v-if="metro.color"
              :class="b('metro-dot')"
              :style="`background-color: #${metro.color}`"
            >
              M
            </span>
            <span :class="b('metro-name')">{{ metro.name }}</span>
          </div>
        </template>
        <p :class="b('name')">
          {{ getPharmacyBrand(pharmacy) }},
          {{ getRegionName(pharmacy.regionIds[0]) }}
        </p>
      </div>

      <FormButton
        :size="ButtonSize.MEDIUM"
        :style-type="ButtonStyle.BORDER"
        :class="
          b('select-button', {
            active:
              favoriteStore.favoritePharmacy?.storeId === pharmacy.storeId,
          })
        "
        @click.stop="onPharmacySelect(pharmacy)"
      >
        {{
          favoriteStore.favoritePharmacy?.storeId === pharmacy.storeId
            ? $t('ui.select.drop')
            : $t('ui.select.select')
        }}
      </FormButton>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { ILocalStore } from '@/entities/stores/model';
import { Region, useCityStore } from '@/entities/city';
import { useFavoriteStore } from '@/entities/favorite/store';

defineProps({
  storesList: {
    type: Array as PropType<ILocalStore[]>,
    default: () => [],
  },
  title: {
    type: String,
    default: '',
  },
});

const cityStore = useCityStore();
const favoriteStore = useFavoriteStore();

function getPharmacyBrand(pharmacy: ILocalStore) {
  const storeId = pharmacy.baseStoreId;

  if (storeId === 'gz.ru') {
    return 'Горздрав';
  }

  if (storeId === '366.ru') {
    return '36,6';
  }

  return storeId;
}

function onPharmacyClicked(pharmacy: ILocalStore) {
  emit('on-pharmacy-clicked', pharmacy);
}

function onPharmacySelect(pharmacy: ILocalStore) {
  if (favoriteStore.favoritePharmacy?.storeId === pharmacy.storeId) {
    favoriteStore.removeFavoritePharmacy();
  } else {
    emit('on-pharmacy-select', pharmacy);
  }
}

function getRegionName(regionId: string) {
  const region = cityStore.regionCityList.find(
    (reg: Region) => reg.regionId === regionId,
  );
  return region ? region.name : '';
}

const emit = defineEmits(['on-pharmacy-clicked', 'on-pharmacy-select']);

const { b } = useStyle('pharmacy-item');
</script>

<style scoped lang="scss">
$block: pharmacy-item;

.#{$block} {
  list-style-type: none;
  width: 100%;
  height: fit-content;
  padding: 0;
  max-height: none;

  &__pharmacy-inner {
    position: relative;
    width: 100%;
    background: color('white-light');
    padding: 8px;

    @include desktop {
      padding: 16px;
    }
  }

  &__pharmacy-item {
    position: relative;
    width: 100%;
    background: color('grey-concrete');
    padding: 8px;
  }

  &__select-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 32px;
    border-color: color('grey-dark-silver');
    color: color('grey-dim');
  }

  &__address,
  &__metro-name {
    @include fontRegular;
    max-width: 55%;

    @include desktop {
      @include fontRegH4;
      max-width: 72%;
    }
  }

  &__metro {
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    gap: 2px;
  }

  &__metro-dot {
    @include fontBoldSmall;
    color: color('white-light');
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__name {
    @include fontCapture;
    color: color('grey-nobel');
  }

  &__sub-title {
    @include fontRegular;
    line-height: 24px;
    margin-bottom: 8px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__select-button {
      color: color('primary');
      border-color: color('primary');

      @include hover {
        color: color('secondary');
        border-color: color('secondary');
        opacity: 0.7;
      }
    }
  }
}
</style>
