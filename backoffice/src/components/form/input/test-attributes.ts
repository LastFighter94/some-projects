import { getTestAttributes, getTestSelectors } from '@/utils/test.ts';

export const COMPONENT_NAME = 'form-input';

export enum InputTestElementName {
    label = 'label',
    input = 'input',
    append = 'append',
    errorMessage = 'error-message'
}

export const inputTestAttributes = getTestAttributes(COMPONENT_NAME, InputTestElementName);
export const inputTestSelectors = getTestSelectors(COMPONENT_NAME, InputTestElementName);
