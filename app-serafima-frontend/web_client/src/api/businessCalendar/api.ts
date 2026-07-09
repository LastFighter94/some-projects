import { baseFetch, baseURL } from 'src/api/coreApi';

import { IBusinessCalendar } from './models';

export async function fetchBusinessCalendar(
  onlyNonWorkingDays = false,
): Promise<{
  items: IBusinessCalendar[];
}> {
  const fullURL = new URL(
    `${baseURL}/business_calendar?only_non_working_days=${onlyNonWorkingDays}`,
  );

  return await baseFetch(fullURL);
}
