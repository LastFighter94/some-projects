export function getDateWithMonth(date: Date) {
  const f = (n: number) => (n > 9 ? n : `0${n}`);

  const day = date.getDate();
  const month = date.getMonth() + 1;
  const key = f(month);
  const ruMonth = MonthNames[key as keyof typeof MonthNames];

  return `${day} ${ruMonth}`;
}

export const MonthNames = {
  '01': 'января',
  '02': 'февраля',
  '03': 'марта',
  '04': 'апреля',
  '05': 'мая',
  '06': 'июня',
  '07': 'июля',
  '08': 'августа',
  '09': 'сентября',
  '10': 'октября',
  '11': 'ноября',
  '12': 'декабря',
};
