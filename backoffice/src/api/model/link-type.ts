import { LinkTypeDtoDirectionalTypeEnum } from '@/api/generated/link';

export const LintTypeNames = {
  [LinkTypeDtoDirectionalTypeEnum.Direct]: 'прямая связь',
  [LinkTypeDtoDirectionalTypeEnum.Bidirectional]: 'двухсторонняя связь',
};
