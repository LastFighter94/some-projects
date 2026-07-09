<template>
  <div :class="b()">
    <div :class="b('scores')">
      <p v-for="score in scores" :key="score.id" :class="b('label')">
        {{ score.label }}
      </p>
    </div>
    <div :class="b('year')">
      <p :class="b('title')">Год:</p>
      <div :class="b('tabs')">
        <UiTabCatalog
          v-for="year in years"
          :key="year.id"
          variant="product-tab"
          :text="year.label"
          :selected="selectedYearId === year.id"
          @update:selected="(value) => onSelectYear(year.id, value)"
        />
      </div>
    </div>

    <div :class="b('size')">
      <p :class="b('title')">Объём:</p>
      <div :class="b('tabs')">
        <UiTabCatalog
          v-for="size in sizes"
          :key="size.id"
          variant="product-tab"
          :text="size.label"
          :selected="selectedSizeId === size.id"
          @update:selected="(value) => onSelectSize(size.id, value)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiTabCatalog } from '~/shared/ui/tab-catalog';

const scores = [
  { id: 0, label: 'VIVINO 4.2' },
  { id: 1, label: 'WS 94' },
  { id: 2, label: 'JS 94' },
  { id: 3, label: 'RP 94' },
];

const years = [
  { id: 0, label: '2019' },
  { id: 1, label: '2020' },
  { id: 2, label: '2021' },
];

const sizes = [
  { id: 0, label: '375 мл' },
  { id: 1, label: '0,75 л' },
];

const selectedYearId = ref<number | null>(null);
const selectedSizeId = ref<number | null>(null);

function onSelectYear(id: number, value: boolean) {
  if (value) {
    selectedYearId.value = id;
    return;
  }

  if (selectedYearId.value === id) {
    selectedYearId.value = null;
  }
}

function onSelectSize(id: number, value: boolean) {
  if (value) {
    selectedSizeId.value = id;
    return;
  }

  selectedSizeId.value =
    selectedSizeId.value === id ? null : selectedSizeId.value;
}

const { b } = useStyle('product-id-options');
</script>

<style scoped lang="scss">
$block: 'product-id-options';

.#{$block} {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__scores {
    display: flex;
    gap: 8px;

    @include tablet {
      display: none;
    }
  }

  &__label {
    padding: 4px;
    width: max-content;
    border-radius: 4px;
    background-color: color(soft-grey);
    color: color(dark-violet);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
  }

  &__title {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__tabs {
    margin-top: 8px;
    display: flex;
    gap: 6px;
  }
}
</style>
