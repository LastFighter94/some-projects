export interface IWineInfoData {
  id: number;
  title: string;
  text: string;
  value: number;
}

export const wineInfoData: IWineInfoData[] = [
  {
    id: 0,
    title: 'Цвет',
    text: 'Насыщенность и глубина цвета',
    value: 12,
  },
  {
    id: 1,
    title: 'Вкус',
    text: 'Наличие или отсутствие дефектов во вкусе',
    value: 50,
  },
  {
    id: 3,
    title: 'Аромат',
    text: 'Яркость аромата, его напор и глубина',
    value: 45,
  },
];
