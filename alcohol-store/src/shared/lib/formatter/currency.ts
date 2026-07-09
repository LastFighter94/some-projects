export function formatCurrency(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyWithName(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    currencyDisplay: 'name',
  }).format(value);
}

export function formatCurrencyByName(value: number, name: string = 'руб.') {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    currencyDisplay: 'code',
  })
    .format(value)
    .replace('RUB', name)
    .trim();
}
