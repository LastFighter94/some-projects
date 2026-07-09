import { defineStore } from 'pinia';
import { useLoadingStore } from 'src/stores/loadingStore';
import {
  ppProductObjectItem,
  ppProductParamItem,
} from 'src/api/ppProductsObjects/models';
import {
  fetchPpProductObjectsDict,
  fetchPpProductParamsDict,
} from 'src/api/ppProductsObjects/api';

interface IState {
  ppProductObjectDict: ppProductObjectItem[];
  ppProductParamDict: ppProductParamItem[];
}

export const useDictStore = defineStore('dict', {
  state: (): IState => ({
    ppProductObjectDict: [],
    ppProductParamDict: [],
  }),
  getters: {
    getPpProductObjectDict: (state) => state.ppProductObjectDict,
    getPpProductParamDict: (state) => state.ppProductParamDict,
  },
  actions: {
    async loadPpProductsDictionary() {
      const loadingStore = useLoadingStore();

      try {
        loadingStore.startLoading('dicts');
        const ppObjectsDictResponse = await fetchPpProductObjectsDict();
        const ppParamsDictResponse = await fetchPpProductParamsDict();
        this.ppProductObjectDict = ppObjectsDictResponse.items;
        this.ppProductParamDict = ppParamsDictResponse.items;
      } catch (error) {
        console.error(error);
      } finally {
        loadingStore.stopLoading('dicts');
      }

      if (!this.ppProductObjectDict.length) {
        throw new Error('Не удалось загрузить словарь пп продуктов');
      }

      if (!this.ppProductParamDict.length) {
        throw new Error('Не удалось загрузить словарь пп параметров');
      }
    },
  },
});
