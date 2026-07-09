export enum HeaderEvents {
  updateValue = 'update:value',
  add = 'add',
  delete = 'delete',
}

export interface Filter {
  search: undefined | string;
  filters: {
    active: undefined | boolean,
  }
}
