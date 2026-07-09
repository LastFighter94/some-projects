export const stringUtils = {
  /** Пишем с большой буквы первое слово */
  capitalizeFirstLetter: function (str: string): string {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  /** Подготавливаем окончание слова, в зависимости от числа
   *  Примеры: 1 день, 2 дня, 5 дней */
  prepareEnding: function (
    rawCount: number | string,
    firstWord: string,
    secondWord: string,
    thirdWord: string,
    withCount?: boolean,
    hideEmpty?: boolean,
  ): string {
    const count = +rawCount;

    /** Не показываем окончание для нулевых значений */
    if (!count && hideEmpty) {
      return "0";
    }

    /** Последние две цифры нужны для корректной обработки 10-19 */
    const lastTwoDigits = count % 100;

    /** Последняя цифра используется для остальных случаев */
    const lastDigit = count % 10;

    const resultWord =
      lastTwoDigits >= 10 && lastTwoDigits <= 19
        ? thirdWord
        : lastDigit === 1
          ? firstWord
          : lastDigit >= 2 && lastDigit <= 4
            ? secondWord
            : thirdWord;

    return withCount ? `${rawCount} ${resultWord}` : resultWord;
  },
};
