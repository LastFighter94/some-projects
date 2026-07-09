import { axios } from '@/app/api';
import { MOW_CITY_ID, type Region, SPE_CITY_ID } from '@/entities/city/model';
import { serverLog } from '@/shared/lib/server-log.ts';

export default {
  getRegionCities,
};

const cityEndpoints = {
  getRegionCities: () =>
    axios.get<Array<Region>>('/api/v1/dictionary-data/cities'),
};

async function getRegionCities(): Promise<Array<Region>> {
  let regionCities: Array<Region> = [];
  const priorityRegions = {
    MOW: 1,
    MOS: 2,
    SPE: 3,
  };

  const cityPriority = {
    [MOW_CITY_ID]: 1, // Москва
    [SPE_CITY_ID]: 1, // Санкт-Петербург
  };

  try {
    const { data } = await cityEndpoints.getRegionCities();

    // положим приоритет
    const regions = data.map((region) => {
      // @ts-ignore
      if (priorityRegions[region.regionId]) {
        // @ts-ignore
        region.priority = priorityRegions[region.regionId];
      }

      region.cities = region.cities.map((city) => {
        // @ts-ignore
        if (cityPriority[city.cityId]) {
          // @ts-ignore
          city.priority = cityPriority[city.cityId];
        }

        return city;
      });

      region.cities = region.cities.sort((a, b) => {
        // @ts-ignore
        if (a.priority || b.priority) {
          // @ts-ignore
          return (a.priority || 99) - (b.priority || 99);
        }

        return a.name.localeCompare(b.name);
      });

      return region;
    });

    regionCities = regions.sort((a, b) => {
      // @ts-ignore
      if (a.priority || b.priority) {
        // @ts-ignore
        return (a.priority || 99) - (b.priority || 99);
      }

      return a.name.localeCompare(b.name);
    });
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return regionCities;
}
