/**
 * Генерирует уникальный id
 */
export function id(): string {
  return String(Math.round(Math.random() * 1000000));
}

/**
 * Делает из длинной строки - хеш код для уникализации (либо генерации id на основе данных)
 * @param {String} text
 */
export function getHash(text: string): string {
  let hash = 0; const
    len = text.length;
  // eslint-disable-next-line no-plusplus
  for (let i = 0; i < len; i++) {
    // eslint-disable-next-line no-bitwise
    hash = ((hash << 5) - hash) + text.charCodeAt(i);
    // eslint-disable-next-line no-bitwise
    hash |= 0; // to 32bit integer
  }
  return String(hash);
}

/**
 * Склонение
 * @param number
 * @param titles
 */
export function declOfNum(number: number, titles: Array<string>) {
  const cases = [2, 0, 1, 1, 1, 2];
  return titles[(number % 100 > 4 && number % 100 < 20) ? 2 : cases[(number % 10 < 5) ? number % 10 : 5]];
}

/**
 * Это файл
 * @param input
 */
export function isFile(input: any) {
  return Boolean('File' in window && input instanceof File);
}

/**
 * Получить расширение файла
 * @param file
 */
export function getFileExtension(file: File) {
  const ext = file.name.split('.').pop();
  if (ext === file.name) return '';
  return String(ext).toLowerCase();
}

/**
 * Преобразовывает русский текст в английский
 * @param word
 */
export function transliterate(word: string) {
  const A: {[key: string]: string} = {
    ' ': '-',
  };
  let result = '';

  A['Ё'] = 'YO'; A['Й'] = 'I'; A['Ц'] = 'TS'; A['У'] = 'U'; A['К'] = 'K'; A['Е'] = 'E'; A['Н'] = 'N'; A['Г'] = 'G'; A['Ш'] = 'SH'; A['Щ'] = 'SCH'; A['З'] = 'Z'; A['Х'] = 'H'; A['Ъ'] = ''; A['Ь'] = '';
  A['ё'] = 'yo'; A['й'] = 'i'; A['ц'] = 'ts'; A['у'] = 'u'; A['к'] = 'k'; A['е'] = 'e'; A['н'] = 'n'; A['г'] = 'g'; A['ш'] = 'sh'; A['щ'] = 'sch'; A['з'] = 'z'; A['х'] = 'h'; A['ъ'] = ''; A['ь'] = '';
  A['Ф'] = 'F'; A['Ы'] = 'I'; A['В'] = 'V'; A['А'] = 'A'; A['П'] = 'P'; A['Р'] = 'R'; A['О'] = 'O'; A['Л'] = 'L'; A['Д'] = 'D'; A['Ж'] = 'ZH'; A['Э'] = 'E';
  A['ф'] = 'f'; A['ы'] = 'i'; A['в'] = 'v'; A['а'] = 'a'; A['п'] = 'p'; A['р'] = 'r'; A['о'] = 'o'; A['л'] = 'l'; A['д'] = 'd'; A['ж'] = 'zh'; A['э'] = 'e';
  A['Я'] = 'YA'; A['Ч'] = 'CH'; A['С'] = 'S'; A['М'] = 'M'; A['И'] = 'I'; A['Т'] = 'T'; A['Ь'] = ''; A['Б'] = 'B'; A['Ю'] = 'YU';
  A['я'] = 'ya'; A['ч'] = 'ch'; A['с'] = 's'; A['м'] = 'm'; A['и'] = 'i'; A['т'] = 't'; A['ь'] = ''; A['б'] = 'b'; A['ю'] = 'yu';

  for (let i = 0; i < word.length; i += 1) {
    const c = word.charAt(i);

    result += A[c] ?? c;
  }

  return result;
}

/**
 * Проверяет, что значение является непустой строкой
 * @param value Проверяемое значение
 * @returns true, если значение - непустая строка
 */
export function notEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}
