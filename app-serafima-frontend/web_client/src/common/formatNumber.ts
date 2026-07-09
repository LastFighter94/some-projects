/**
 * Превращает строку в число с начиональным калоритом разделения разрядов
 *
 * @param {number|string} val - Число или строка
 * @param {number} [maxDigits=2] - Число знаков после запятой (максимум)
 * @param {number} [minDigits=2] - Число знаков после запятой (минимум)
 */
export function formatNumber(
  val: string | number | null,
  maxDigits = 2,
  minDigits = 2,
): string {
  const notNullVal = Number(val ?? 0);
  return notNullVal.toLocaleString('ru-RU', {
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  });
}

/**
 * Превращает строку в число с фиксированной длинной после запятой
 *
 * @param {number|string} value - Число или строка
 * @param {number} [digits=3] - Число знаков после запятой
 * @return {number} Если некорректное число то 0
 */
export function toFixedNumber(value: number | string, digits = 3) {
  const parsedValue = parseFloat(String(value));

  if (Number.isNaN(parsedValue)) {
    return 0;
  }

  const fixed = parsedValue.toFixed(digits);
  return parseFloat(fixed);
}
