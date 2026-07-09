import { RouteLocationRaw } from 'vue-router';

export interface AlphabetLetterSection {
  letter: string;
  products: AlphabetLetterProduct[];
}
export interface AlphabetLetterProduct {
  name: string;
  link: RouteLocationRaw | null;
}
