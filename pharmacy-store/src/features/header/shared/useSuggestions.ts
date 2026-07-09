import debounce from 'lodash/debounce';
import { RouteLocationRaw } from 'vue-router';
import { productApi, ProductSuggests } from '@/entities/product';
import { routerPath } from '@/router';
import { CatalogPageQueryKey } from '@/entities/catalog';

export enum SuggestRouteTypes {
  SEARCH = 'SEARCH',
  PRODUCT = 'PRODUCT',
  CATEGORY = 'CATEGORY',
}

interface SuggestHistoryItem {
  name: string;
  path: RouteLocationRaw;
}

const SUGGESTIONS_HISTORY_KEY = 'suggestions_history';
const MAX_SEARCH_HISTORY_ITEMS = 6; // Максимальное количество записей в истории поиска

export function useSuggestions() {
  const suggestItems = ref<ProductSuggests | null>(null);
  const historyItems = ref<SuggestHistoryItem[]>([]);
  const onInputSearchDebounce = debounce(onInputSearch, 1000);

  async function onInputSearch(e: Event) {
    const { value } = e.target as HTMLInputElement;

    if (!value) {
      suggestItems.value = null;
    }

    if (value.length < 3) {
      return;
    }

    suggestItems.value = await productApi.getSuggests(value);
  }

  function getRoutePath(value: string, type: SuggestRouteTypes) {
    if (type === SuggestRouteTypes.SEARCH) {
      return routerPath.search({
        [CatalogPageQueryKey.text]: value,
      });
    }

    if (type === SuggestRouteTypes.CATEGORY) {
      return routerPath.categoryId({
        id: value,
      });
    }

    return routerPath.productId(value);
  }

  function saveCurrentHistoryItems() {
    localStorage.setItem(
      SUGGESTIONS_HISTORY_KEY,
      JSON.stringify(historyItems.value),
    );
  }

  function deleteHistoryItemByIndex(index: number) {
    historyItems.value?.splice(index, 1);

    saveCurrentHistoryItems();
  }

  function addHistoryItem(item: SuggestHistoryItem) {
    const index = historyItems.value.findIndex(
      (historyItem) => historyItem.name === item.name,
    );

    if (index !== -1) {
      historyItems.value.splice(index, 1);
    }

    historyItems.value.unshift(item);

    if (historyItems.value.length > MAX_SEARCH_HISTORY_ITEMS) {
      historyItems.value.splice(MAX_SEARCH_HISTORY_ITEMS);
    }

    saveCurrentHistoryItems();
  }

  function clearHistory() {
    historyItems.value = [];

    saveCurrentHistoryItems();
  }

  onMounted(() => {
    historyItems.value = JSON.parse(
      localStorage.getItem(SUGGESTIONS_HISTORY_KEY) ?? '[]',
    );
  });

  return {
    suggestItems,
    onInputSearchDebounce,
    historyItems,

    onInputSearch,
    getRoutePath,
    deleteHistoryItemByIndex,
    clearHistory,
    addHistoryItem,
  };
}
