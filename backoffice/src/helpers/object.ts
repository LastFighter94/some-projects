import forEach from 'lodash/forEach';
import isNil from 'lodash/isNil';

/**
 * Берет значения из data если они есть (а ключи берет у source)
 * @param source {object}
 * @param data {object}
 */
export function mapByKeys(source: any, data: any) {
  return Object.keys(source).reduce((acc: any, key: string) => {
    if (Array.isArray(data[key]) && !data[key].length) {
      return acc;
    }

    if (data[key]) {
      acc[key] = data[key];
    }

    return acc;
  }, source);
}

// удаляем все пустые поля и null и undefined
export function clearObject<T extends Record<string, any>>(initialObject: T): T {
  const keys = Object.keys(initialObject);

  forEach(keys, (key) => {
    clearValue(initialObject, key);
  });

  return initialObject;
}

// пробегаемся по объекту и вызываем колбек на всех значениях (если значение это не объект)
export function itterateByObject<T extends Record<string, any>>(initialObject: T, callback: (object: T, key: keyof T, fullPath: string) => void, keysPath = []): void {
  const keys = Object.keys(initialObject);

  const itterateByKey = (initialObject: T, key: keyof T) => {
    const value = initialObject[key];

    // такой ключ есть (значение == {}) тогда рекурсия нужна для вложенности
    if (isObject(value) && !Array.isArray(value)) {
      // @ts-ignore:next-line
      itterateByObject(value, callback, [...keysPath, key]);
    } else if (callback && typeof callback === 'function') {
      callback(initialObject, key, [...keysPath, key].join('.'));
    }
  };

  forEach(keys, (key) => {
    itterateByKey(initialObject, key);
  });
}

function clearValue<T extends Record<string, any>>(initialObject: T, key: string): void {
  const value = initialObject[key];

  // такой ключ есть (значение == {}) тогда рекурсия нужна для вложенности
  if (isObject(value) && !Array.isArray(value) && Object.keys(value).length) {
    clearObject(value);

    // если это массив - не пустой
  } else if (Array.isArray(value) && value.length) {
    clearArray(value);

    // если значение пустое - удалим это поле
  } else {
    // пустое значение
    if (isNil(value) || value === '') {
      delete initialObject[key];
    }

    // пустой объект
    if (isObject(value) && !Array.isArray(value) && !Object.keys(value).length) {
      delete initialObject[key];
    }

    // пустой массив
    if (Array.isArray(value) && !value.length) {
      delete initialObject[key];
    }
  }
}

function clearArray<T>(initialArray: Array<T>) {
  forEach(initialArray, (value: T) => {
    // такой ключ есть (значение == {}) тогда рекурсия нужна для вложенности
    if (isObject(value as Record<string, any>) && !Array.isArray(value) && Object.keys(value as Record<string, any>).length) {
      clearObject(value as Record<string, any>);
    }
  });
}

function isObject<T extends Record<string, any>>(sourceObject: T): boolean {
  return sourceObject !== null && typeof sourceObject === 'object';
}
