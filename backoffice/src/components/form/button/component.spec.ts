import { formButton } from './index.ts';
import { COMPONENT_NAME, testSelectors } from '@/components/form/button/test-attributes.ts';

describe(COMPONENT_NAME, () => {
  it('Инициализируется', () => {
    const page = create();
    page.wrapper.should('be.visible');
  });

  it('Передаем название кнопки', () => {
    const name = 'Test Button';
    const page = create({}, { default: name });
    page.wrapper.should('have.text', name);
  });

  it('Проверяем что кнопка задисейблена если передать disabled=true', () => {
    const page = create({ disabled: true });
    page.wrapper.should('be.disabled');
  });

  it('Проверяем что растягивается на всю ширину если передать block=true', () => {
    const page = create({ block: true });
    page.wrapper.invoke('width').should('be.greaterThan', 200);
  });

  it('Проверяем что иконка рендерится если передать icon=save', () => {
    const page = create({ icon: 'save' });
    page.icon.should('be.exist');
  });
});

class ComponentPage {
  get wrapper() {
    return cy.get(testSelectors.block);
  }

  get icon() {
    // @ts-ignore
    return this.wrapper.get(testSelectors.icon);
  }
}

function create(propsData = {}, slots = {}): ComponentPage {
  // @ts-ignore
  cy.mount(formButton, {
    propsData,
    slots: {
      default: 'Cypress Button',
      ...slots,
    },
  });
  return new ComponentPage();
}
