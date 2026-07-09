import { ref } from 'vue';
import type {
  CityAlphabetGroup,
  CitySearchResult,
} from '~/features/select-country-modal/model.ts';

export function useCitySearch(cities: CityAlphabetGroup[]) {
  const search = ref('');
  const searchResult = ref<CitySearchResult[]>([]);

  return {
    search,
    searchResult,
    onChangeSearch: (query: string) => {
      search.value = query;
      searchResult.value = searchCities(cities, query);
    },
  };
}

function highlightMatch(cityName: string, queryLower: string): string | null {
  const cityLower = cityName.toLowerCase();
  const index = cityLower.indexOf(queryLower);
  const len = index + queryLower.length;

  if (index === -1) return null;

  return `${cityName.slice(0, index)}<span>${cityName.slice(index, len)}</span>${cityName.slice(len)}`;
}

function searchCities(
  groups: CityAlphabetGroup[],
  query: string,
): CitySearchResult[] {
  const queryLower = query.trim().toLowerCase();
  if (!queryLower) return [];

  return groups
    .reduce((acc: CitySearchResult[], { cities }) => {
      cities.forEach((city) => {
        if (city.name.toLowerCase().includes(queryLower)) {
          acc.push({
            ...city,
            highlightedName: highlightMatch(city.name, queryLower),
          });
        }
      });

      return acc;
    }, [])
    .sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();

      const aStarts = aName.startsWith(queryLower);
      const bStarts = bName.startsWith(queryLower);

      if (aStarts !== bStarts) return aStarts ? -1 : 1;

      return aName.localeCompare(bName, 'ru');
    });
}
