import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { getDateWithMonth } from '@/shared/lib/date.ts';

export function shippingTimeHandler(shippingTime?: string): string {
  const time: string[] = [];

  // дни
  if (shippingTime?.indexOf('d') !== -1) {
    const foundDay = shippingTime?.match(/\d+d/);
    const count =
      foundDay && foundDay.length ? Number(foundDay[0].replace('d', '')) : 0;
    const currentDate = new Date();
    const actualDate = currentDate.setDate(currentDate.getDate() + count);

    time.push(getDateWithMonth(new Date(actualDate)));
  }

  // часы
  time.push(replaceWithValue('h', ['час', 'часа', 'часов'], shippingTime));

  // минуты
  time.push(replaceWithValue('m', ['минуту', 'минуты', 'минут'], shippingTime));

  return time.filter((item) => !!item).join(' ');
}

function replaceWithValue(
  type: 'm' | 'h',
  declensions: string[],
  shippingTime?: string,
) {
  const regExp = { m: /\d+m/, h: /\d+h/ };
  let result = '';

  if (shippingTime?.indexOf(type) !== -1) {
    const foundItem = shippingTime?.match(regExp[type]);
    const number =
      foundItem && foundItem.length
        ? Number(foundItem[0].replace(type, ''))
        : 0;

    if (number) {
      result = `${number} ${declensionOfNum(number, declensions)}`;
    }
  }

  return result;
}
