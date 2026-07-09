import { AlphabeticalList } from '@/shared/ui/alphabet';
import {
  AlphabetLetterProduct,
  AlphabetLetterSection,
} from '@/shared/ui/alphabetical-letter';

export interface AlphabetPage {
  panel: AlphabeticalList[];
  sections: AlphabetLetterSection[];
  productsWithNumbers: AlphabetLetterProduct[];
}

export const defaultAlphabetPage: AlphabetPage = {
  panel: [],
  sections: [],
  productsWithNumbers: [],
};
