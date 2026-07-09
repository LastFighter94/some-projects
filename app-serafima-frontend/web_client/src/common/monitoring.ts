// Функция для получения числового суффикса
const getLastNumber = (str: string) => {
  const match = str.match(/(\d{2})$/);
  return match ? parseInt(match[0], 10) : 0;
};

const getFirstFourDigits = (str: string) => {
  const match = str.match(/^(\d{4})/);
  return match ? parseInt(match[0], 10) : 0;
};

export function monitoringSort(a: string, b: string): number {
  const yearA = getFirstFourDigits(a);
  const yearB = getFirstFourDigits(b);

  if (yearA !== yearB) {
    return yearB - yearA;
  }

  const numberA = getLastNumber(a);
  const numberB = getLastNumber(b);

  if (numberA !== numberB) {
    return numberB - numberA;
  }

  return getLastNumber(b) - getLastNumber(a);
}

export function findMaxElements(arr: string[]) {
  let maxSD: string | null = null;
  let maxM: string | null = null;

  arr.forEach((item) => {
    // Проверка для элементов с "СД"
    if (item.includes('СД')) {
      if (!maxSD || getLastNumber(item) > getLastNumber(maxSD)) {
        maxSD = item;
      }
    }

    // Проверка для элементов с "М"
    if (item.includes('М') && !item.includes('ТМ')) {
      if (!maxM || getLastNumber(item) > getLastNumber(maxM)) {
        maxM = item;
      }
    }
  });

  // Если не нашли элемент с "М", проверим элементы с ТМ"
  if (!maxM) {
    arr.forEach((item) => {
      if (item.includes('ТМ')) {
        maxM = item;
      }
    });
  }

  if (!maxSD || !maxM) return null;

  // Возвращаем массив с найденными элементами
  return [maxSD, maxM];
}
