import { baseFetch, /* baseFetchVoid, */ baseURL } from 'src/api/coreApi';

import { INextcloudDirectories } from './models';

export async function fetchNextcloudDirectories(): Promise<{
  folders: INextcloudDirectories;
}> {
  const fullURL = new URL(`${baseURL}/nextcloud/directories`);

  return await baseFetch(fullURL);
}
