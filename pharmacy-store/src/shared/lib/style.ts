import isNil from 'lodash/isNil';
import { useRuntimeConfig } from 'nuxt/app';
import { extendedTheme, THEME } from '@/shared/lib/theme';

interface Modifiers {
  [key: string]: boolean | string;
}

type BlockParam = string | Modifiers | boolean;

function useBlock(
  param1: BlockParam,
  param2: BlockParam,
  param3: BlockParam,
  componentName: string,
  currentTheme: string,
): string {
  let className = null;
  let modifiers: Modifiers = {};
  let useTheme = false;

  if (typeof param1 === 'string') {
    className = param1;
  } else if (typeof param1 === 'object' && Object.keys(param1).length) {
    modifiers = param1;
  } else if (typeof param1 === 'boolean') {
    useTheme = param1;
  }

  if (param2 && typeof param2 === 'object' && Object.keys(param2).length) {
    modifiers = param2;
  } else if (typeof param2 === 'boolean') {
    useTheme = param2;
  }

  if (typeof param3 === 'boolean') {
    useTheme = param3;
  }

  const initialClass = `${componentName}${className ? `__${className}` : ''}`;

  const resModifiers = Object.keys(modifiers).reduce((acc, key) => {
    if (typeof modifiers[key] === 'boolean' && modifiers[key]) {
      acc.push(`${initialClass}--${key}`);
    } else if (
      ['number', 'string'].includes(typeof modifiers[key]) &&
      !isNil(modifiers[key]) &&
      modifiers[key] !== 'undefined'
    ) {
      acc.push(`${initialClass}--${key}--${modifiers[key]}`);
    }

    return acc;
  }, [] as Array<string>);

  resModifiers.unshift(initialClass);

  if (useTheme) {
    const theme = currentTheme as THEME;

    if (theme in extendedTheme && extendedTheme[theme]) {
      resModifiers.push(`${initialClass}--theme--${extendedTheme[theme]}`);
    }

    resModifiers.push(`${initialClass}--theme--${currentTheme}`);
  }

  return resModifiers.join(' ');
}

export function useStyle(componentName = '') {
  const config = useRuntimeConfig();
  const currentTheme = config.public.theme;

  const b = (
    className: BlockParam = '',
    modifiers: BlockParam = {},
    useTheme: string | boolean = '',
  ) => useBlock(className, modifiers, useTheme, componentName, currentTheme);

  return {
    b,
  };
}
