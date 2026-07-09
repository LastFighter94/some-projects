<template>
  <FilterPanel v-model:search-text="searchText" @clear="clearFilters">
    <ser-select
      v-model="filters.gates"
      :options="['1', '2', '3', '4', '5']"
      :max-count="5"
      sorted-selected
      dense
      multiple
      label="Гейты"
      class="col"
      style="max-width: 250px"
    />
    <ser-select
      v-model="filters.states"
      :options="filterStatesOptions"
      :max-count="3"
      dense
      multiple
      emit-value
      map-options
      label="Состояния"
      class="col"
      style="max-width: 300px"
    />
  </FilterPanel>
</template>

<script setup lang="ts">
import { watch, ref, computed, onMounted } from 'vue';
import cloneDeep from 'lodash.clonedeep';
// import { LocalStorage } from 'quasar';
import { Checklist } from './model';

const emit = defineEmits(['update']);

const props = defineProps<{
  checklists: Array<Checklist>;
}>();

const searchText = ref('');

interface FilterProps {
  gates: string[];
  states: string[];
}

const defaultFilters = {
  gates: [],
  states: [],
} as FilterProps;

const mountFilters = {
  gates: [],
  states: ['active', 'draft'],
} as FilterProps;

const filters = ref<FilterProps>(cloneDeep(mountFilters));

const filterStatesOptions = [
  {
    label: 'Черновики',
    value: 'draft',
  },
  {
    label: 'Активные',
    value: 'active',
  },
  {
    label: 'Архивные',
    value: 'archive',
  },
];

function sortChecklistByDefault(a: Checklist, b: Checklist) {
  if (a.gate === b.gate) {
    return b.id - a.id;
  }
  return parseInt(a.gate, 10) - parseInt(b.gate, 10);
}

function filterChecklistBySearch(item: Checklist) {
  const search = searchText.value.toLowerCase();
  if (!search) {
    return true;
  }
  // Поиск по гейту
  if (item.gate === search) {
    return true;
  }
  // Поиск по описанию и названию
  const label = item.name.toLowerCase() + item.description.toLowerCase();
  return label.includes(search);
}

function filterChecklistByFilters(item: Checklist) {
  const { gates } = filters.value;
  const { states } = filters.value;

  if (gates.length && !gates.includes(item.gate)) {
    return false;
  }

  if (states.length && !states.includes(item.state)) {
    return false;
  }

  return true;
}

function clearFilters() {
  filters.value = cloneDeep(defaultFilters);
}

const filteredChecklists = computed(() =>
  [...(props.checklists ?? [])]
    ?.sort(sortChecklistByDefault)
    ?.filter(filterChecklistBySearch)
    ?.filter(filterChecklistByFilters),
);

onMounted(() => {
  // const localFilters = LocalStorage.getItem<FilterProps>('checklists-filters');
  // if (localFilters && 'gates' in localFilters && 'states' in localFilters) {
  //   filters.value = cloneDeep(localFilters);
  // }
});

watch(
  filteredChecklists,
  (list) => {
    emit('update', list);
    // LocalStorage.set('checklists-filters', filters.value);
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
