import { THEME } from '@/shared/lib/theme';

type Phones = {
  [key in THEME]: {
    MOS: string;
    other: string;
  };
};

export const phones: Phones = {
  [THEME.THIRTY_SIX_SIX]: {
    MOS: '8 495 797 6 336',
    other: '8 800 700 3 660',
  },
  [THEME.GZ]: {
    MOS: '8 499 653 6 277',
    other: '8 800 700 9 300',
  },
  [THEME.LOT]: {
    MOS: '8 499 653 6 277',
    other: '8 800 700 9 300',
  },
};
