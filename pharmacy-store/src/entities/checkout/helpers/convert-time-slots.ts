import {
  CheckoutDeliveryTimeSlots,
  CheckoutDropDownListTimeSlots,
  DeliveryTimeSlot,
} from '@/entities/checkout';
import { formatCurrency } from '@/shared/lib/formatter';

export function convertTimeSlotsToDropdown(timeSlots: DeliveryTimeSlot[]) {
  const availability: CheckoutDropDownListTimeSlots = {};

  timeSlots.forEach(({ start, end, price }, index) => {
    const { dateLabel, timeLabel } = getTimeslotLabel(start, end);

    if (!availability[dateLabel]) {
      availability[dateLabel] = [];
    }
    availability[dateLabel].push({
      label: timeLabel,
      value: index,
      data: {
        price: formatCurrency(price),
      },
    });
  });

  return {
    dropDownList: {
      date: Object.keys(availability).map((date) => ({
        label: date,
        value: date,
      })),
      time: availability,
    },
    timeSlotsFromServer: timeSlots,
  } satisfies CheckoutDeliveryTimeSlots;
}

function formatDateLabel(date: Date) {
  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });
  const shortDateFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  });
  const today = new Date();
  const tomorrow = new Date(Date.now() + 86400000).toDateString();

  let label = dateFormatter.format(date);

  if (date.toDateString() === today.toDateString()) {
    label = `Сегодня, ${shortDateFormatter.format(date)}`;
  } else if (date.toDateString() === tomorrow) {
    label = `Завтра, ${shortDateFormatter.format(date)}`;
  }

  return label;
}

export function getTimeslotLabel(
  start?: string,
  end?: string,
): {
  dateLabel: string;
  timeLabel: string;
} {
  const label = {
    dateLabel: '',
    timeLabel: '',
  };
  const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (start && end) {
    const startDate = new Date(start);
    const endDate = new Date(end);

    label.dateLabel = formatDateLabel(startDate);
    label.timeLabel = `c ${timeFormatter.format(startDate)} до ${timeFormatter.format(endDate)}`;
  } else {
    label.dateLabel = formatDateLabel(new Date());
    label.timeLabel = 'Экспресс от 30 минут';
  }

  return label;
}
