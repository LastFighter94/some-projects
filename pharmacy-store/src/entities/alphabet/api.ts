import { RouteLocationRaw } from 'vue-router';
import { axios } from '@/app/api';
import {
  AlphabetPage,
  defaultAlphabetPage,
  ServerAlphabetResponse,
} from './model';
import { routerPathContext } from '@/router';
import { AlphabetLetterProduct } from '@/shared/ui/alphabetical-letter';
import { serverLog } from '@/shared/lib/server-log.ts';

type GetRouterLink = (id: string) => RouteLocationRaw;

export default {
  getAllActiveIngredient,
  getAllManufacturers,
};

const alphabetEndpoints = {
  getAllActiveIngredient: () =>
    axios.get<ServerAlphabetResponse>(
      '/api/v1/product-search/active-ingredient',
    ),
  getAllManufacturers: () =>
    axios.get<ServerAlphabetResponse>('/api/v1/product-search/manufacturer'),
};

async function getAllActiveIngredient(): Promise<AlphabetPage | null> {
  try {
    const routerLink = routerPathContext().mnnCatalog;
    const { data } = await alphabetEndpoints.getAllActiveIngredient();

    return getAlphabetPage(data, (id: string) => routerLink({ id }));
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getAllManufacturers(): Promise<AlphabetPage | null> {
  try {
    const routerLink = routerPathContext().manufacturerCatalog;
    const { data } = await alphabetEndpoints.getAllManufacturers();

    return getAlphabetPage(data, (id: string) => routerLink({ id }));
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

export function getAlphabetPage(
  serverData: ServerAlphabetResponse,
  getRouterLink: GetRouterLink,
): AlphabetPage {
  const page: AlphabetPage = {
    ...defaultAlphabetPage,
    productsWithNumbers: getTransformedProducts(
      serverData.filter((item) => /^\d/.test(item.name)),
      getRouterLink,
    ),
  };
  const englishAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const russianAlphabet = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';

  const englishPanel = englishAlphabet.split('').map((letter, index) => {
    const isActive = serverData.some((item) => item.name.startsWith(letter));
    return {
      id: russianAlphabet.length + index,
      letter,
      isActive,
    };
  });

  const russianPanel = russianAlphabet.split('').map((letter, index) => {
    const isActive = serverData.some((item) => item.name.startsWith(letter));
    return {
      id: index,
      letter,
      isActive,
    };
  });

  page.panel = [englishPanel, russianPanel];

  page.sections = [...englishAlphabet, ...russianAlphabet]
    .map((letter) => {
      const products = getTransformedProducts(
        serverData.filter((item) => item.name.startsWith(letter)),
        getRouterLink,
      );

      return {
        letter,
        products,
      };
    })
    .filter((section) => section.products.length > 0);

  return page;
}

function getTransformedProducts(
  serverData: ServerAlphabetResponse,
  getRouterLink: GetRouterLink,
): AlphabetLetterProduct[] {
  return serverData.map((item) => ({
    name: item.name,
    link: getRouterLink(item.prefix ? item.prefix : item.url || ''),
  }));
}
