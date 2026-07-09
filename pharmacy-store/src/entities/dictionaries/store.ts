import { defineStore } from 'pinia';
import { IMetro } from '@/entities/dictionaries/model';

export const useDictionaryStore = defineStore('dictionary', () => {
  // Список метро
  const metroList = ref<Array<IMetro>>([]);

  // Сохранить список метро
  function setMetroList(newMetroList: Array<IMetro>) {
    metroList.value = newMetroList;
  }

  return {
    metroList,
    setMetroList,
  };
});
