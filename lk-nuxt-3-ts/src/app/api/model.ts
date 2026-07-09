import { serverLog } from '@/shared/lib/server-log.ts';

export type BaseResponse = {
  statusCode: number;
  error: string;
};

export type ApiResponse<T> = BaseResponse & T;

export async function apiCall<T>(
  fn: () => Promise<{ data: ApiResponse<T> }>,
): Promise<ApiResponse<T>> {
  try {
    const { data } = await fn();

    // Если пришла ошибка от API
    if (data.error !== 'none') {
      serverLog(data, true);
    }

    return data;
  } catch (e: any) {
    if (e?.response?.status === 401) {
      // console.log('401 detected');

      await navigateTo('/');

      // можно раскомментировать текст ниже, но тогда в try-catch ничего прилетать не будет - проще делать log ошибок
      throw new Error('unauthorized');

      // return {
      //   statusCode: 401,
      //   error: 'unauthorized',
      // } as ApiResponse<T>;
    }

    throw e;

    // можно раскомментировать текст ниже, но тогда в try-catch ничего прилетать не будет - проще делать log ошибок
    // return {
    //   statusCode: 500,
    //   error: (e as Error).message || 'Unknown error',
    // } as ApiResponse<T>;
  }
}
