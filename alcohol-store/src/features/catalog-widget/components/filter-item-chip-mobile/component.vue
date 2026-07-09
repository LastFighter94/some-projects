<template>
  <section :class="b()">
    <div :class="b('options')">
      <UiFilter
        v-for="(filter, index) in filters"
        :key="index"
        :label="filter.name"
        :count="filter.amount ? filter.amount.toString() : ''"
        :clear="!!filter.selected"
        :active="!!filter.selected"
        @click="toggleActive(filter, index)"
      />
    </div>

    <div v-if="displayLimit" :class="b('actions')" @click="onClickWatchAll()">
      <span :class="b('watch-all-option')" v-text="'Смотреть все'" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiFilter } from '~/shared/ui/filter';
import {
  type Attribute,
  FacetDtoTypeEnum,
  type Value,
} from '~/entities/catalog/model';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('filter-chip');

const router = useRouter();
const catalogWidgetStore = useCatalogWidgetStore();

const props = defineProps<Attribute & { attributeIndex: number }>();
const emit = defineEmits<{ (e: 'watchAll'): void }>();

const displayLimit = computed<boolean>(
  () => props.values.length > catalogWidgetStore.checkboxDisplayLimit,
);

const filters = computed(() =>
  displayLimit.value
    ? props.values.slice(0, catalogWidgetStore.checkboxDisplayLimit)
    : props.values,
);

function onClickWatchAll() {
  emit('watchAll');
}

function toggleActive(filter: Value, valueIndex: number) {
  if (filter.selected) {
    catalogWidgetStore.clearSelectedFacet(router, {
      type: FacetDtoTypeEnum.String,
      code: props.code,
      attributeIndex: props.attributeIndex,
      nameValue: filter.name,
    });
  } else {
    catalogWidgetStore.updateFacet(router, {
      type: FacetDtoTypeEnum.String,
      code: props.code,
      value: filter.name,
      checked: true,
      index: {
        attribute: props.attributeIndex,
        value: valueIndex,
      },
    });
  }
}
</script>

<style scoped lang="scss">
$block: filter-chip;

.#{$block} {
  &__options {
    display: flex;
    align-items: flex-start;
    align-content: flex-start;
    gap: 6px;
    align-self: stretch;
    flex-wrap: wrap;
  }

  &__actions {
    display: flex;
    justify-content: space-between;
    padding-top: 16px;
  }

  &__watch-all-option {
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    color: color('amethyst-purple');
  }
}
</style>
