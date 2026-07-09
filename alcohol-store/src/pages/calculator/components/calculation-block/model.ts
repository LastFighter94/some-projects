import { ref } from 'vue';

interface ICalculatorFilterData {
  id: number;
  text: string;
  selected: boolean;
}

export const seasonFilters = ref<ICalculatorFilterData[]>([
  { id: 0, text: 'Зима', selected: false },
  { id: 1, text: 'Весна', selected: false },
  { id: 2, text: 'Лето', selected: false },
  { id: 3, text: 'Осень', selected: false },
]);

export const consumptionFilters = ref<ICalculatorFilterData[]>([
  { id: 0, text: 'Скромно', selected: false },
  { id: 1, text: 'Средне', selected: false },
  { id: 2, text: 'Активно', selected: false },
]);

export const softDrinksFilters = ref<ICalculatorFilterData[]>([
  { id: 0, text: 'Вода', selected: false },
  { id: 1, text: 'Сок', selected: false },
]);
