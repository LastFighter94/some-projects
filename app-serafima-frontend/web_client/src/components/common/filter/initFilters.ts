import { FiltersInfo, FiltersStateType } from 'components/common/filter/models';
import { ref } from 'vue';
import { cloneDeep } from 'lodash';

export const initializeFilters = (filtersInfoArr: FiltersInfo) => {
  const mountFilters: FiltersStateType = {};

  filtersInfoArr.forEach(({ filterKey, value }) => {
    mountFilters[filterKey] = value;
  });

  const filters = ref(cloneDeep(mountFilters));
  const firstStateFilters = ref(cloneDeep(mountFilters));
  const filtersCount = ref(0);

  const isOpenFiltersBar = ref<boolean>(false);
  const resetFiltersWatcherNum = ref<number>(0);

  const resetFilters = () => {
    // Reset filters to their initial state
    filters.value = JSON.parse(JSON.stringify(firstStateFilters.value));
    resetFiltersWatcherNum.value++;
  };

  return {
    filters,
    isOpenFiltersBar,
    resetFiltersWatcherNum,
    resetFilters,
    filtersCount,
  };
};
