interface IDefaultPlaceholders {
  ingredients: string;
  difficulty: string;
  cocktails: string;
  taste: string;
}

export interface IOptionsData {
  label: string;
  value: string;
}

interface ISectionData {
  key: keyof IDefaultPlaceholders;
  title: string;
  options: IOptionsData[];
}

export const ingredientsOptions: IOptionsData[] = [
  { label: 'Мерло', value: '1' },
  { label: 'Совиньон Блан', value: '2' },
  { label: 'Сира', value: '3' },
  { label: 'Каберне Совиньон', value: '4' },
  { label: 'Шардоне', value: '5' },
];

export const difficultyOptions: IOptionsData[] = [
  { label: 'Низкая', value: '1' },
  { label: 'Средняя', value: '2' },
  { label: 'Высокая', value: '3' },
];

export const cocktailsOptions: IOptionsData[] = [
  { label: 'Горячие', value: '1' },
  { label: 'Десерты', value: '2' },
  { label: 'Классика', value: '3' },
  { label: 'Миксы', value: '4' },
  { label: 'Лонги', value: '5' },
];

export const tasteOptions: IOptionsData[] = [
  { label: 'Дейзи', value: '1' },
  { label: 'Джулеп', value: '2' },
  { label: 'Кардинал', value: '3' },
  { label: 'Коллинз', value: '4' },
  { label: 'Кобблер', value: '5' },
];

export const sections: ISectionData[] = [
  {
    key: 'ingredients',
    title: 'Ингредиенты',
    options: ingredientsOptions,
  },
  {
    key: 'difficulty',
    title: 'Сложность',
    options: difficultyOptions,
  },
  {
    key: 'cocktails',
    title: 'Тип коктейля',
    options: cocktailsOptions,
  },
  {
    key: 'taste',
    title: 'Вкус',
    options: tasteOptions,
  },
];
