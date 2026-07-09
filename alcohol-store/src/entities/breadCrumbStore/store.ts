import { defineStore } from 'pinia';
import { ref } from 'vue';
import { type CatBreadCrumb } from '~/entities/breadCrumbStore/model/store-model';
import { type Breadcrumb } from '~/shared/ui/breadcrumbs';

export const useBreadCrumbsStore = defineStore('breadCrumbsStore', () => {
  // state
  const breadCrumbsArr = ref<Breadcrumb[]>([]);
  const categoryBreadCrumbs = ref<CatBreadCrumb[]>([]);

  // actions
  function setBreadCrumbsArr(arr: Breadcrumb[]) {
    breadCrumbsArr.value = arr;
  }

  function setCategoryBreadCrumbs(arr: CatBreadCrumb[]) {
    categoryBreadCrumbs.value = arr;
  }

  return {
    breadCrumbsArr,
    categoryBreadCrumbs,
    setBreadCrumbsArr,
    setCategoryBreadCrumbs,
  };
});
