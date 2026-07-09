import { ref } from 'vue';

export interface IPagination {
  sortBy: string;
  descending: boolean;
  page: number;
  rowsPerPage: number;
  rowsNumber?: number;
}

export const usePagination = () => {
  const pagination = ref<IPagination>({
    sortBy: '',
    descending: false,
    page: 1,
    rowsPerPage: 50,
    rowsNumber: 0,
  });

  return {
    pagination,
  };
};
