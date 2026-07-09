/* eslint-disable */

export const isEmptyValue = (value: any) =>
  ['', null, undefined, '{}'].includes(value) === true ||
  (Array.isArray(value) === true && value.length === 0) ||
  (typeof value === 'object' && Object.keys(value).length === 0);
