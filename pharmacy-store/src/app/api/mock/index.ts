import { getCatalogPage, getProductsFromCatalog } from './catalog';
import { getAnalogues, getProductIdPage } from './product';

export default {
  catalog: {
    getPage: getCatalogPage,
    getProducts: getProductsFromCatalog,
  },
  product: {
    getPageById: getProductIdPage,
    getAnalogues,
  },
};
