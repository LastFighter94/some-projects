import { type Price } from '~/entities/dictionary/model';
import { type StateNewSubscription } from '~/entities/stores/globStore/store-model.ts';
import { rL } from '~/shared/locale/ru.ts';
import { TagTypes } from '~/shared/ui/tag/model.ts';
import type {
  PaymentCreatePayload,
  PaymentCreateResponse,
} from '~/entities/payment/model';
import { paymentApi } from '~/entities/payment';

type NameFields = {
  firstName?: string;
  lastName?: string;
  patronymic?: string;
};

export function getFullName(user: NameFields): string {
  if (!user) return '';

  return [user.firstName, user.lastName, user.patronymic]
    .filter(Boolean)
    .join(' ');
}

// todo - невероятно костыльная функция на сервере
// - так как по сути должно возвращать dayTariff | weekTariff | monthTariff
// - period. Вместо этого дни возвращается период, на недели период 0 - берем из week
// - на месяца period и month совпадает, слава богу
export function textByPriceInfo(price: Price) {
  const textByPriceInfoDayDict: Record<number, string> = {
    7: 'В неделю',
  };

  const textByPriceInfoWeekDict: Record<number, string> = {
    1: 'В неделю',
    12: 'В неделю',
    24: 'Недели',
    26: 'В неделю',
  };

  const textByPriceInfoMonthDict: Record<number, string> = {
    1: 'В месяц',
    6: 'Месяцев',
    12: 'Месяцев',
  };

  // Можно оставить так, тогда проще будет текстовые баги ловить - порой надо "Недели" а не "В неделю"
  // const weekSuffix = textByPriceInfoWeekDict[price.week] ?? '?';
  // const monthSuffix = textByPriceInfoMonthDict[price.period] ?? '?';

  const weekSuffix = textByPriceInfoWeekDict[price.week] ?? 'В неделю';
  const monthSuffix = textByPriceInfoMonthDict[price.period] ?? 'В месяц';

  if (price.dayTarif) {
    return textByPriceInfoDayDict[price.period] ?? '?';
  }

  if (price.weekTarif) {
    return [1, 0].includes(price.period)
      ? weekSuffix
      : `${price.week} ${weekSuffix}`;
  }

  if (price.monthTarif) {
    return price.period === 1 ? monthSuffix : `${price.period} ${monthSuffix}`;
  }

  return '?';
}

export function getPriceString(price: number | undefined, currency?: string) {
  if (price === undefined) return '';
  if (price === 0) return 0;
  const value = price / 100;

  // если есть currency — форматируем с пробелами
  const formatted = value.toLocaleString('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    useGrouping: true,
  });

  if (currency) {
    return `${formatted} ${currency}`;
  }

  return `${formatted}`;
}

// todo по-хорошему нужно просто из описаний в админке убрать все теги и возвращать строчки
export function killTagsInStr(str: string) {
  return str.replace(/<[^>]*>/g, '');
}

export const getPromoSubscriptionTariffType = (
  newSubscription: StateNewSubscription,
) => {
  // period == 7, promoSubscriptionTariffType = 1
  // period == 14, promoSubscriptionTariffType = 2
  // period == 1, promoSubscriptionTariffType = 3 (month)
  // period == 12, promoSubscriptionTariffType = 3 (year)

  const value = newSubscription.period || newSubscription.month;

  const promoSubscriptionTariffTypeKeys: Record<number, number> = {
    7: 1,
    14: 2,
    1: 3,
    12: 4,
  };

  return promoSubscriptionTariffTypeKeys[value];
};

export function truncate(str: string | undefined, maxLength = 10): string {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength)}...`;
}

export function actB2CnameByType(type: number) {
  let actType;
  switch (type) {
    case 2:
      actType = 2;
      break;
    case 4:
      actType = 6;
      break;
    case 5:
      actType = 7;
      break;
    case 6:
    case 7:
      actType = 8;
      break;
    case 8:
      actType = 9;
      break;
    default:
      actType = type;
      break;
  }

  type ActTypeKey = 1 | 2 | 3 | 4 | 6 | 7 | 8 | 9;

  const mapping: Record<ActTypeKey, string> = {
    1: rL.act.receipt,
    2: rL.act.return,
    3: rL.act.exchange,
    4: rL.act.unilateral,
    6: rL.act.keep,
    7: rL.act.returnFromKeep,
    8: rL.act.work,
    9: rL.act.redeemed,
  };

  return mapping[actType as ActTypeKey] || '';
}

// 2026-02-10T15:41:53+0000
export function getDateOptionOne(value: string | null): string {
  if (!value) return '';
  return new Date(value).toLocaleDateString().replaceAll('/', '.');
}

export function formatPhone(value: string): string {
  let number = value.replace(/\D/g, '');
  if (!number.startsWith('7')) number = `7${number}`;

  const part1 = number.slice(0, 1);
  const part2 = number.slice(1, 4);
  const part3 = number.slice(4, 7);
  const part4 = number.slice(7, 9);
  const part5 = number.slice(9, 11);

  let formatted = '+';
  if (part1) formatted += part1;
  if (part2) formatted += ` (${part2}`;
  if (part2.length === 3) formatted += ')';
  if (part3) formatted += ` ${part3}`;
  if (part4) formatted += `-${part4}`;
  if (part5) formatted += `-${part5}`;

  return formatted;
}

export function formatUnixToDate(timestamp: number): string {
  const date = new Date(timestamp * 1000); // секунды → миллисекунды

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}

export function getLocalDate(value?: Date | string | number): string {
  if (!value) return '-';

  const date = new Date(value);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}

export function dateFormat(str: any) {
  const res = new Date(str * 1000).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  if (res) {
    return res;
  }
  return '';
}

export function tagColorByStatus(status: number) {
  // - 1 = не активна
  // - 2 = требуется оплата
  // - 3 = доставка
  // - 4 = в аренде
  // - 5 = приостановлена
  // - 6 = получение
  // - 7 = устройство украдено

  if (status === 1) return TagTypes.grey;
  if (status === 2) return TagTypes.orange;
  if (status === 3) return TagTypes.blue;
  if (status === 4) return TagTypes.green;
  if (status === 5) return TagTypes.orange;
  if (status === 6) return TagTypes.blue;
  if (status === 7) return TagTypes.red;
  return TagTypes.grey;
}

export const createPayment = async (
  subscriptionId: any,
  city: number,
): Promise<void> => {
  // if (!globalStore.getClient) return; - только если аргументом прокидывать
  // client из store, иначе side effects будут непредсказуемые.
  // Пример - переход "назад" после перехода на ссылку оплаты

  try {
    const payload: PaymentCreatePayload = {
      subscriptionId,
      type: 2,
      city,
    };

    const payment: PaymentCreateResponse =
      await paymentApi.paymentCreate(payload);

    window.location.href = payment.formUrl;
  } catch (error) {
    // обработка ошибки
    console.error('Payment error:', error);
  }
};

export function fnTypeToSupport() {
  window.open('https://t.me/kruti_kolesa_bot?roistat_visit=2240415', '_blank');
}
