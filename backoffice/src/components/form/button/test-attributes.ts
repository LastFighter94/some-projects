import { getTestAttributes, getTestSelectors } from '@/utils/test.ts';

export const COMPONENT_NAME = 'form-button';

enum TestElementName {
  icon = 'icon',
}

export const testAttributes = getTestAttributes(COMPONENT_NAME, TestElementName);
export const testSelectors = getTestSelectors(COMPONENT_NAME, TestElementName);
