import { defineStore } from 'pinia';
import { computed, reactive } from 'vue';
import {
  categoryNames,
  type IState,
} from '~/entities/catalog/model/store-model.ts';
import {
  type FacetDto,
  type ProductCategoryResponse,
  type selectedFilterChipArrValue,
} from '~/entities/catalog/model/endpoint-response.ts';
import type { sortVal } from '~/pages/product-catalog-category/models.ts';
import { type ProductFromList } from '~/entities/product/model/server-model.ts';

export const useCatalogFiltersStore = defineStore('catalogFilters', () => {
  const state = reactive<IState>({
    categoryName: categoryNames.wine,
    categoryProductsNumber: 33,
    isShowMobilePopupOptions: false,
    mobilePopupOptions: [],
    mobilePopupOptionsName: '',
    isProductsGridDisplay: false,
    facetResponse: [],
    selectedFacets: {},
    currentPage: 1,
    totalPages: 0,
    sizePerPage: 10,
    categoryProductsBeingFetchedNum: 0,
    // эта переменная нужна для того, чтобы сделать watch на selectedFacets - так как selectedFacets это объект, то отследить его можно либо
    // заменив на новый объект (при преобразовании в функции setSelectedFacets клонируем selectedFacets - накидываем на него логику и
    // пихаем в нужный объект, изменения увидит watch) - но при этом идет большое количество запросов, поэтому было принято решение
    // сделать такого рода dirtyHack
    categoryInfoObj: null,
    sortVal: null,
    selectedFilterChipArrValue: [],
    isDisplayMobileFilters: false,
    productsArr: [],
  });

  // getters
  const getCategoryName = computed(() => state.categoryName);
  const getCategoryProductsCount = computed(() => state.categoryProductsNumber);
  const getIsShowMobilePopupOptions = computed(
    () => state.isShowMobilePopupOptions,
  );
  const getMobilePopupOptions = computed(() => state.mobilePopupOptions);
  const getMobilePopupOptionsName = computed(
    () => state.mobilePopupOptionsName,
  );
  const getIsProductsGridDisplay = computed(() => state.isProductsGridDisplay);
  const getFacetResponse = computed(() => state.facetResponse);
  const getSelectedFacets = computed(() => state.selectedFacets);
  const getCurrentPage = computed(() => state.currentPage);
  const getTotalPages = computed(() => state.totalPages);
  const getSizePerPage = computed(() => state.sizePerPage);
  const getCategoryProductsBeingFetchedNum = computed(
    () => state.categoryProductsBeingFetchedNum,
  );
  const getCategoryInfoObj = computed(() => state.categoryInfoObj);
  const getSortVal = computed(() => state.sortVal);
  const getSelectedFilterChipArrValue = computed(
    () => state.selectedFilterChipArrValue,
  );
  const getIsDisplayMobileFilters = computed(
    () => state.isDisplayMobileFilters,
  );
  const getProductsArr = computed(() => state.productsArr);

  // actions
  function setCategoryName(
    categoryName: (typeof categoryNames)[keyof typeof categoryNames],
  ) {
    state.categoryName = categoryName;
  }
  function setIsShowMobilePopupOptions(isShow: boolean) {
    state.isShowMobilePopupOptions = isShow;
  }
  function setMobilePopupOptions(options: { value: string; label: string }[]) {
    state.mobilePopupOptions = options;
  }
  function setMobilePopupOptionsName(name: string) {
    state.mobilePopupOptionsName = name;
  }
  function setIsProductsGridDisplay(isProductsGridDisplay: boolean) {
    state.isProductsGridDisplay = isProductsGridDisplay;
  }

  function setFacetResponse(facetArr: Array<FacetDto>) {
    state.facetResponse = facetArr;
  }

  // при изменении чекбокса
  function setSelectedFacets(
    filterType: string,
    item: { label: string; value: any },
    checked: boolean,
    code: string,
  ) {
    const router = useRouter();
    const route = useRoute();

    const commonTypeFilterLogic = () => {
      // общее поведение для всех фильтров
      if (state.currentPage > 1) {
        // в связи с багом - допустим, всего 11 товаров, выводим по 10, выбрана 2 страниц, потом берем фильтр, где должнен
        // быть вывод 1 или двух позиций, а так как страница все еще 2ая - то они не выведутся
        setCurrentPage(1);
      }

      state.categoryProductsBeingFetchedNum += 1;
      setSelectedFilterChipArrValue();
    };

    // -------------------------------
    // 📌 1. Обработка NUMBER-фильтра
    // -------------------------------
    if (filterType === 'NUMBER') {
      if (!state.selectedFacets.NUMBER) {
        state.selectedFacets.NUMBER = {};
      }

      const { min, max } = item.value;

      // записываем строго объект
      state.selectedFacets.NUMBER[code] = { min, max };

      // обновляем query
      const newQuery = { ...route.query };
      newQuery[code] = `${min}-${max}`;
      router.replace({ query: newQuery });

      commonTypeFilterLogic();

      return; // ❗ ВАЖНО: не пускать дальше в чекбоксы
    }

    // ---------------------------------------------------
    // 📌 2. Обычная логика чекбоксов (String и пр. фильтры)
    // ---------------------------------------------------
    const { label } = item;

    // создаем типовую ветку, если не существует
    if (!state.selectedFacets[filterType]) {
      state.selectedFacets[filterType] = {};
    }

    const typeGroup = state.selectedFacets[filterType];

    if (checked) {
      // если выбрали чекбокс
      if (!typeGroup[code] || !Array.isArray(typeGroup[code])) {
        // создаём массив ТОЛЬКО для чекбоксных фильтров
        typeGroup[code] = [];
      }

      const arr = typeGroup[code] as (string | number)[];

      if (!arr.includes(label)) {
        arr.push(label);
      }
    } else {
      // если сняли чекбокс
      if (typeGroup[code] && Array.isArray(typeGroup[code])) {
        const arr = typeGroup[code] as (string | number)[];
        typeGroup[code] = arr.filter((l) => l !== label);

        if ((typeGroup[code] as (string | number)[]).length === 0) {
          delete typeGroup[code];
        }
      }

      // если в typeGroup больше нет ключей — удалить весь тип
      if (Object.keys(typeGroup).length === 0) {
        delete state.selectedFacets[filterType];
      }
    }

    commonTypeFilterLogic();

    // Собираем query для router.replace
    const newQuery = { ...route.query }; // сохраняем текущие параметры

    if (typeGroup[code] && Array.isArray(typeGroup[code])) {
      if (typeGroup[code].length > 0) {
        newQuery[code] = typeGroup[code].join('_-_');
      } else {
        delete newQuery[code];
      }
    }

    router.replace({ query: newQuery });
  }

  function clearSelectedFacet(filterType: string, code: string) {
    const router = useRouter();
    const route = useRoute();
    const typeGroup = state.selectedFacets[filterType];

    if (!typeGroup || !typeGroup[code]) return;

    // Удаляем конкретный код
    delete typeGroup[code];

    // Если после удаления typeGroup пустой — удаляем весь filterType
    if (Object.keys(typeGroup).length === 0) {
      delete state.selectedFacets[filterType];
    }

    // Увеличиваем счётчик, чтобы watchers сработали
    state.categoryProductsBeingFetchedNum += 1;
    setSelectedFilterChipArrValue();

    // Обновляем URL: удаляем query-параметр с ключом code
    const newQuery = { ...route.query };
    delete newQuery[code];

    router.replace({ query: newQuery });
  }

  function setCurrentPage(currentPage: number) {
    state.currentPage = currentPage;
  }

  function setTotalPages(totalPages: number) {
    state.totalPages = totalPages;
  }

  function setSizePerPage(sizePerPage: number) {
    state.sizePerPage = sizePerPage;
  }

  function setCategoryProductsBeingFetchedNum(
    categoryProductsBeingFetchedNum: number,
  ) {
    state.categoryProductsBeingFetchedNum = categoryProductsBeingFetchedNum;
  }

  function setIncrementToCategoryProductsBeingFetchedNum() {
    state.categoryProductsBeingFetchedNum += 1;
  }

  function setCategoryInfoObj(categoryInfoObj: ProductCategoryResponse | null) {
    state.categoryInfoObj = categoryInfoObj;
  }

  function setSortVal(sortVal: sortVal | null) {
    state.sortVal = sortVal;
    state.categoryProductsBeingFetchedNum += 1;
  }

  function setSelectedFilterChipArrValue() {
    // На основании:
    // динамического объекта выбранных фильтров (getSelectedFacets),
    // и статического объекта всех фильтров (getFacetResponse)
    // собрали массив объектов selectedFilterValues, где будут только активные фильтры с их типом, кодом, названием и списком значений.
    // При этом не забыли фильтровать массив полученных значений если уже был повтор или если мы убрали значения.

    const newSelected: selectedFilterChipArrValue[] = [];

    Object.entries(getSelectedFacets.value).forEach(
      ([filterType, filtersByCode]) => {
        if (!Object.keys(filtersByCode).length) return;

        const facetGroup = getFacetResponse.value.find(
          (f) => f.type === filterType,
        );
        if (!facetGroup || !facetGroup.attributes?.length) return;

        Object.keys(filtersByCode).forEach((code) => {
          const attribute = facetGroup.attributes!.find((a) => a.code === code);
          if (!attribute) return;

          newSelected.push({
            label: attribute.name!,
            filterType,
            code: attribute.code!,
            values: attribute.values!,
          });
        });
      },
    );

    // Обновляем массив полностью, чтобы удалить устаревшие фильтры
    state.selectedFilterChipArrValue = newSelected;
  }

  function setIsDisplayMobileFilters(isDisplayMobileFilters: boolean) {
    state.isDisplayMobileFilters = isDisplayMobileFilters;
  }

  function setSelectedFacetsToDefault() {
    state.selectedFacets = {};
    state.selectedFilterChipArrValue = [];
    state.categoryProductsBeingFetchedNum += 1;

    const router = useRouter();
    router.replace({ query: {} });
  }

  function setProductsArr(productsArr: ProductFromList[]) {
    state.productsArr = productsArr;
  }

  return {
    // state
    ...state,

    // getters
    getCategoryName,
    getCategoryProductsCount,
    getIsShowMobilePopupOptions,
    getMobilePopupOptions,
    getMobilePopupOptionsName,
    getIsProductsGridDisplay,
    getFacetResponse,
    getSelectedFacets,
    getCurrentPage,
    getTotalPages,
    getSizePerPage,
    getCategoryProductsBeingFetchedNum,
    getCategoryInfoObj,
    getSortVal,
    getSelectedFilterChipArrValue,
    getIsDisplayMobileFilters,
    getProductsArr,

    // actions
    setCategoryName,
    setIsShowMobilePopupOptions,
    setMobilePopupOptions,
    setMobilePopupOptionsName,
    setIsProductsGridDisplay,
    setFacetResponse,
    setSelectedFacets,
    setCurrentPage,
    setTotalPages,
    setSizePerPage,
    setCategoryProductsBeingFetchedNum,
    setCategoryInfoObj,
    setIncrementToCategoryProductsBeingFetchedNum,
    clearSelectedFacet,
    setSortVal,
    setSelectedFilterChipArrValue,
    setIsDisplayMobileFilters,
    setSelectedFacetsToDefault,
    setProductsArr,
  };
});
