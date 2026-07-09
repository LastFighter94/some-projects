import { TabOptionsType } from '@/shared/ui/tab';
import { PRODUCT_TABS } from '../model';

export default function useTabs() {
  const tabOptions: TabOptionsType[] = [
    {
      id: 0,
      value: 'Основное',
    },
    {
      id: 1,
      value: 'Аналоги',
    },
    {
      id: 2,
      value: 'Наличие в аптеках',
    },
    {
      id: 3,
      value: 'Инструкция',
    },
  ];

  const bundleTabOptions: TabOptionsType[] = [
    {
      id: 0,
      value: 'Основное',
    },
    {
      id: 1,
      value: 'Наличие в аптеках',
    },
    {
      id: 2,
      value: 'Состав набора',
    },
    {
      id: 3,
      value: 'Вопросы и ответы',
    },
  ];

  return {
    tabOptions,
    bundleTabOptions,
    onToggleTabItem,
  };
}

function onToggleTabItem({ value }: TabOptionsType) {
  let id: string = '';
  if (value === PRODUCT_TABS.MAIN) {
    id = 'product-first-main-section';
  } else if (value === PRODUCT_TABS.ANALOGUES) {
    id = 'product-analogues-slider';
  } else if (value === PRODUCT_TABS.QUESTIONS_ANSWERS) {
    id = 'product-answers-questions';
  } else if (value === PRODUCT_TABS.INSTRUCTIONS) {
    id = 'product-instructions';
  } else if (value === PRODUCT_TABS.AVAILABILITY) {
    id = 'product-availability';
  } else if (value === PRODUCT_TABS.BUNDLE) {
    id = 'bundle';
  }

  const element = document.getElementById(id);

  if (element) {
    const offset = 124;

    window.scrollTo({
      behavior: 'smooth',
      top: element.getBoundingClientRect().top + window.scrollY - offset,
    });
  }
}
