export const getDefaultValueUtility = {
  str: (val?: string | null) => val || '',
  num: (val?: number | null) => val || 0,
  arr: <T>(val?: T[] | null) => (val?.length ? val : []),
};
