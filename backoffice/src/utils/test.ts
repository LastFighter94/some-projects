import mapValues from 'lodash/mapValues';

const ATTRIBUTE_NAME = 'data-test';

type TestLocator = Record<string, string>;

type Selectors<T> = {
  [P in keyof T]?: string
};

type TestSelectors<T> = {block: string} & Selectors<T>

interface Attribute {
  [ATTRIBUTE_NAME]: string
}

type Attributes<T> = {
  [P in keyof T]?: Attribute
};

type TestAttributes<T> = {block: Attribute} & Attributes<T>

export function tid(block: string, element?: string): string {
  if (!block) {
    throw new Error('Параметр "block" обязателен');
  }

  if (element) {
    return `${block}-${element}`;
  }

  return block;
}

export function createTestLocatorsFactory(block: string) {
  return (element = ''): string => {
    const testId = tid(block, element);
    return `[${ATTRIBUTE_NAME}~=${testId}]`;
  };
}

export const createTestSelectorFactory = createTestLocatorsFactory;

export function getTestSelectors<T extends TestLocator>(block: string, selectors?: T): TestSelectors<T> {
  const testLocatorsFactory = createTestLocatorsFactory(block);

  const blockSelector = {
    block: testLocatorsFactory(),
  };

  if (!selectors) {
    return blockSelector;
  }

  const mappedSelectors = mapValues(selectors, (value: string) => testLocatorsFactory(value));

  return { ...blockSelector, ...mappedSelectors };
}

export function getTestAttributes<T extends TestLocator>(block: string, selectors?: T): TestAttributes<T> {
  const blockSelector = {
    block: { [ATTRIBUTE_NAME]: tid(block) },
  };

  if (!selectors) {
    return blockSelector;
  }

  const mappedSelectors = mapValues(selectors, (value: string) => ({ [ATTRIBUTE_NAME]: tid(block, value) }));

  return { ...blockSelector, ...mappedSelectors };
}
