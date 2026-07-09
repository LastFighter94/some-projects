<template>
  <div ref="chipRef" :class="b()" @click="onClick()">
    <UiFilter
      :label="attribute.name"
      :clear="true"
      :count="count"
      :with-brackets="true"
      @remove="onRemove"
    />
    <div v-if="openFilterChip" :class="b('opened-chip')">
      <h4>{{ attribute.name }}</h4>

      <FilterItemCheckbox
        v-bind="attribute"
        :attribute-index="attribute.index"
        :show-actions="false"
        @update-checkbox="closePopup"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiFilter } from '~/shared/ui/filter';
import FilterItemCheckbox from '../filter-item-checkbox/component.vue';
import {
  type CatalogAttributeWithType,
  FacetDtoTypeEnum,
} from '~/entities/catalog/model';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import type { ClearedCatalogWidgetFacet } from '~/features/catalog-widget/store/model.ts';
import type { FilterCheckboxUpdateEventParams } from '~/features/catalog-widget/components/filter-item-checkbox/model.ts';

const { b } = useStyle('selected-filter-chip');

const router = useRouter();
const catalogWidgetStore = useCatalogWidgetStore();

const props = defineProps<{ attribute: CatalogAttributeWithType }>();

const openFilterChip = ref(false);
const chipRef = ref<HTMLElement | null>(null);

const count = computed(() => {
  const len = props.attribute.values.filter((v) => !!v.selected).length;

  return len ? len.toString() : '';
});

function onClick() {
  if (props.attribute.type !== FacetDtoTypeEnum.Number) {
    openFilterChip.value = true;
  }
}

function onRemove(event: Event) {
  event.stopPropagation();
  openFilterChip.value = false;

  const params: ClearedCatalogWidgetFacet = {
    type: props.attribute.type,
    code: props.attribute.code,
    attributeIndex: props.attribute.index,
  };

  if (params.type === FacetDtoTypeEnum.Number) {
    if ('min' in props) {
      params.postfix = catalogWidgetStore.postfixForNumAttribute.min;
    } else if ('max' in props) {
      params.postfix = catalogWidgetStore.postfixForNumAttribute.max;
    }
  }

  catalogWidgetStore.clearSelectedFacet(router, params);
}

function closePopup({ checked, name }: FilterCheckboxUpdateEventParams) {
  const unselectedValues = props.attribute.values.filter(
    (v) => v.name !== name && !v.selected,
  );

  if (
    !checked &&
    unselectedValues.length === props.attribute.values.length - 1
  ) {
    openFilterChip.value = false;
  }
}

// Закрытие по клику вне
function handleClickOutside(event: MouseEvent) {
  if (chipRef.value && !chipRef.value.contains(event.target as Node)) {
    openFilterChip.value = false;
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped lang="scss">
$block: 'selected-filter-chip';

.#{$block} {
  position: relative;

  &__opened-chip {
    display: inline-flex;
    padding: 16px 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
    left: 0;
    width: max-content;
    position: absolute;
    top: 38px;
    background: white;
    z-index: 99999900000;
    border-radius: 16px;
    /* Main */
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);

    > h4 {
      font-size: 18px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 25.2px */
    }
  }
}
</style>
