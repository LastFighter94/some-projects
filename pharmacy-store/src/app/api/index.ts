// @ts-nocheck
import axiosInstance from './api-settings.ts';
import mock from './mock';

export default {
  mock,
};
export const axios = axiosInstance;
export * from './model.ts';
export * from './common';
