export const numberUtils = {
  /** Ограничиваем число знаков после точки
   * Убираем нули */
  round: function (value: number, digits = 2): number {
    const factor = 10 ** digits;

    return Math.round(value * factor) / factor;
  },

  /** Рассчитывает конверсию в процентах и форматирует результат.
   * Например: 25 кликов из 100 показов → "25.00%"
   */
  formatCrPercent: function (numerator: number, denominator: number): string {
    if (denominator <= 0) return "0.00% / —";
    return `${((numerator / denominator) * 100).toFixed(2)}%`;
  },
};
