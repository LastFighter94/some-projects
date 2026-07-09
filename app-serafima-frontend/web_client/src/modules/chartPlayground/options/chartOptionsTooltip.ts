import { toFixedNumber } from 'src/common/formatNumber';
import { TooltipItem } from 'chart.js';

export const tooltip = {
  plugins: {
    tooltip: {
      callbacks: {
        label(context: TooltipItem<'bar'>): string {
          if (context.raw !== null && typeof context.raw === 'number') {
            const value = context?.raw ?? 0;
            const digit = value > 100 ? 0 : 3;
            return `${context.dataset.label}: ${toFixedNumber(String(value), digit)}`;
          }
          if (
            context.raw !== null &&
            typeof context.raw === 'object' &&
            Array.isArray(context.raw)
          ) {
            const value = context?.raw?.[1] ?? 0;
            const digit = value > 100 ? 0 : 3;
            return `${context.dataset.label}: ${toFixedNumber(String(value), digit)}`;
          }
          return '';
        },
      },
    },
  },
};
