<template>
  <div :class="b()">
    <UiSearch
      :class="b('search')"
      :model-value="inputValue"
      placeholder="Поиск по адресу"
    />
    <ButtonGeo :class="b('location')" />

    <UiSelect
      v-model="selectValue"
      :class="b('select')"
      :options="selectOptions"
    />

    <div :class="!noOverflow && b('address-wrapper')">
      <div
        v-for="store in mapStoresInfo"
        :key="store.latitude"
        :class="b('address-block')"
        @click="emit('select-address', store)"
      >
        <div :class="b('sub-title')">
          {{ store.address }}
          <SvgIcon
            :class="b('icon')"
            name="save"
            @click="toggleFavoriteStore(store)"
          />
        </div>

        <div
          v-for="data in store.pickupAvailability"
          :key="data.text"
          :class="b('about-content')"
        >
          <p :class="b('text')">{{ data.text }}</p>
          <span :class="b('dotted')" />
          <p :class="b('value')">{{ data.value }}</p>
        </div>
      </div>
      <UiButton
        :class="b('button')"
        :size="BtnSizes.Expends"
        :color="BtnColors.GhostLavender"
        name="Смотреть все магазины"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import { UiSearch } from '~/shared/ui/ui-input/search';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { ButtonGeo } from '~/shared/ui/ui-button/button-geo';
import { useStyle } from '~/shared/lib/style';
import type { IStoreData } from '~/pages/product-id/components/list/model';
import { useFavoriteStore } from '~/entities/favorite/store';

const favoriteStore = useFavoriteStore();

defineProps<{
  noOverflow?: boolean;
  mapStoresInfo?: IStoreData[];
}>();

const emit = defineEmits<{
  'select-address': [marker: IStoreData];
}>();

type SelectOptionType = { id: number; label: string; value: number };
const inputValue = ref('');

const selectOptions: SelectOptionType[] = [
  { id: 0, label: 'Сначала дешевле', value: 0 },
  { id: 1, label: 'Сначала дешевле1', value: 1 },
  { id: 2, label: 'Сначала дешевле2', value: 2 },
];

const selectValue = ref<number>(selectOptions[0].value);

const toggleFavoriteStore = (store: any) => {
  favoriteStore.toggleFavoriteStore(store);
};

const { b } = useStyle('product-list');
</script>

<style scoped lang="scss">
$block: 'product-list';

.#{$block} {
  margin-top: 12px;

  @include tablet {
    margin-top: 28px;
  }

  &__address-wrapper {
    @include tablet {
      max-height: 356px;
      overflow: auto;
    }
  }

  &__location {
    margin-top: 12px;
  }

  &__select {
    margin-top: 13px;
    width: 100%;
  }

  &__address-block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 12px 0;
    border-bottom: 1px solid color(low-grey);
    cursor: pointer;
  }

  &__sub-title {
    width: 100%;
    margin-top: 5px;
    display: flex;
    justify-content: space-between;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__icon {
    color: color(amethyst-purple);
    cursor: pointer;
  }

  &__about-content {
    display: flex;
    align-items: flex-end;
    width: 100%;
    min-height: 20px;
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    white-space: nowrap;
    margin-right: 4px;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__dotted {
    flex: 1;
    border-bottom: 1px dotted color(low-violet);
    margin: 0 4px;
    transform: translateY(-1px);
  }

  &__value {
    color: color(amethyst-purple);
    text-align: right;
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__button {
    margin-top: 20px;
    font-size: 14px;
  }
}
</style>
