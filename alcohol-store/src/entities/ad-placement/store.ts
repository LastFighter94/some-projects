import { defineStore } from 'pinia';
import { ref } from 'vue';
import { type ProductSearchDto } from '~/entities/product/model/server-model';

export const useAdPlacementsStore = defineStore('adPlacementsStore', () => {
  // state
  const addPlacementInfo = ref<Record<string, ProductSearchDto[] | null>>({});

  // actions
  function setAddPlacementInfo(
    data: Record<string, ProductSearchDto[] | null>,
  ) {
    addPlacementInfo.value = data;
  }

  function setAddPlacementSection(
    title: string,
    items: ProductSearchDto[] | null,
  ) {
    addPlacementInfo.value[title] = items;
  }

  return {
    // state
    addPlacementInfo,

    // actions
    setAddPlacementInfo,
    setAddPlacementSection,
  };
});
