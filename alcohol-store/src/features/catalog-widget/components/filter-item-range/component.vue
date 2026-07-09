<template>
  <section :class="b()">
    <div :class="b('inputs-block')">
      <UiInput
        :model-value="min ?? 0"
        autocomplete="on"
        :input-type="'number'"
        :label="''"
        :width="'100%'"
        @update:model-value="onPriceChange($event, true)"
      />

      -

      <UiInput
        :model-value="max ?? 0"
        autocomplete="on"
        :input-type="'number'"
        :label="''"
        :width="'100%'"
        @update:model-value="onPriceChange($event, false)"
      />
    </div>

    <UiRangeSlider
      v-show="showRange"
      :model-value-from="min ?? 0"
      :model-value-to="max ?? 0"
      :min="min"
      :max="max"
      :step="1"
      @update:model-value-from="onPriceChange($event, true)"
      @update:model-value-to="onPriceChange($event, false)"
    />
  </section>
</template>

<script setup lang="ts">
import debounce from 'lodash/debounce';
import { UiInput } from '~/shared/ui/ui-input/input';
import { UiRangeSlider } from '~/shared/ui/range-slider';
import { useStyle } from '~/shared/lib/style.ts';
import { type Attribute, FacetDtoTypeEnum } from '~/entities/catalog/model';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';

const { b } = useStyle('filter-range');

const router = useRouter();
const catalogWidgetStore = useCatalogWidgetStore();

const props = defineProps<Attribute>();

// const priceFrom = ref(props?.min ?? 0);
// const priceTo = ref(props?.max ?? 0);
const showRange = computed(() => props.min !== props.max);

function onPriceChange(price: number, isMin: boolean) {
  updateNumberFacetDebounced(price, isMin);
}

// Debounce-обёртка
const updateNumberFacetDebounced = debounce((price: number, isMin: boolean) => {
  updateNumberFacet(price, isMin);
}, 1000);

function updateNumberFacet(price: number, isMin: boolean) {
  catalogWidgetStore.updateFacet(router, {
    type: FacetDtoTypeEnum.Number,
    code: props.code,
    value: price,
    postfix: isMin ? 'min' : 'max',
  });
}
</script>

<style scoped lang="scss">
$block: 'filter-range';

.#{$block} {
  &__inputs-block {
    display: flex;
    gap: 10px;
    align-items: center;
  }
}
</style>
