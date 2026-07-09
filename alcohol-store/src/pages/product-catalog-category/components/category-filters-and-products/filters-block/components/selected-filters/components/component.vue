<template>
  <div
    ref="chipRef"
    :class="b()"
    @click="
      () => {
        if (props.label !== 'Цена') openFilterChip = true;
      }
    "
  >
    <UiFilter
      :label="label"
      :clear="true"
      :count="String(count)"
      :with-brackets="true"
      @remove="handleRemove"
    />
    <div v-if="openFilterChip" :class="b('opened-chip')">
      <h4>{{ label }}</h4>

      <UiSearch
        v-if="values.length > 5"
        v-model="inputValue"
        :is-thin="true"
        placeholder="Поиск по адресу"
      />

      <div
        :class="
          b('checkbox-options-wrapper', {
            open: values.length > 5,
            close: values.length <= 5,
          })
        "
      >
        <div
          v-for="(item, checkboxInd) in filteredValues"
          :key="checkboxInd"
          :class="b('checkbox-option')"
        >
          <FormCheckbox
            :label="item.name"
            :value="
              catalogFiltersStore.getSelectedFacets?.[props.filterType]?.[
                props.code
              ]?.includes(item.name) || false
            "
            @update:value="
              (checked: boolean) =>
                catalogFiltersStore.setSelectedFacets(
                  props.filterType,
                  { label: item.name ?? '', value: '' },
                  checked,
                  props.code,
                )
            "
          />
          <span> {{ item.amount }} </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiFilter } from '~/shared/ui/filter';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox';
import type { Value } from '~/entities/catalog/model';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';

const { b } = useStyle('selected-filter-chip');

const catalogFiltersStore = useCatalogFiltersStore();

const props = defineProps<{
  label: string;
  clear: boolean;
  code: string;
  count: number;
  values: Value[];
  filterType: string;
}>();

const openFilterChip = ref(false);
const inputValue = ref('');
const chipRef = ref<HTMLElement | null>(null);

const filteredValues = computed(() => {
  const search = inputValue.value.trim().toLowerCase();
  if (!search) return props.values;
  return props.values.filter((val) => val.name?.toLowerCase().includes(search));
});

// Закрытие по клику вне
const handleClickOutside = (event: MouseEvent) => {
  if (chipRef.value && !chipRef.value.contains(event.target as Node)) {
    openFilterChip.value = false;
  }
};

const handleRemove = (event: Event) => {
  event.stopPropagation();
  openFilterChip.value = false;
  catalogFiltersStore.clearSelectedFacet(props.filterType, props.code);
};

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
  font-family: Manrope, serif;
  position: relative;

  &__checkbox-options-wrapper {
    scrollbar-color: color('amethyst-purple') color('white');
    scrollbar-width: thin;
    width: 100%;

    &--open {
      height: 180px;
      overflow: auto;
    }

    &--close {
      height: 180px;
      overflow: hidden;
    }

    ::-webkit-scrollbar {
      width: 6px; /* ширина вертикального scrollbar */
      height: 6px; /* ширина горизонтального scrollbar */
    }

    ::-webkit-scrollbar-track {
      background: color('white');
    }

    ::-webkit-scrollbar-thumb {
      background: color('amethyst-purple');
      border-radius: 12px;
    }
  }

  &__checkbox-option {
    display: flex;
    align-items: center;
    font-size: 16px;
    margin-top: 12px;

    > span {
      color: color('dark-grey');
    }
  }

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
