import { AxiosResponse } from 'axios';
import { CustomPageable } from '@/api/generated/locale';
import type { FormSelectOption } from '@/components/form/select/model.ts';

export type PageDTO<T> = {items?: Array<T>, pageable?: CustomPageable} | Array<T>
export type Request<T> = Promise<AxiosResponse<PageDTO<T>, any>>
export type AnyObject = Record<string, any>
export type Callback<T> = (item: T) => FormSelectOption
