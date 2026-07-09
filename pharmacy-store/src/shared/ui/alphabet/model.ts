export enum AlphabetEventNames {
  UPDATE_SELECTED_SECTION = 'updateSelectedSection',
}
export enum AlphabetSectionType {
  ALL = 'all',
  NUMBER = 'number',
  ENG = 'eng',
  RUS = 'rus',
  SEARCH = 'search',
}
export interface AlphabetEvents {
  (e: 'updateSelectedSection', letter: AlphabetSectionTypeProp): void;
}
export type AlphabetSectionTypeProp = AlphabetSectionType | string;

export interface AlphabeticalLetter {
  id: number;
  letter: string;
  isActive: boolean;
}
export type AlphabeticalList = AlphabeticalLetter[];
