import dayjs from 'dayjs';

export function parseDotDate(dateString: string) {
  const [day, month, year] = dateString.split('.');

  const parsedDate = dayjs(`${year}-${month}-${day}`);

  if (parsedDate.isValid()) {
    return parsedDate.toString();
  }
  return null;
}

export function transformDotsToDash(dateString: string) {
  const [day, month, year] = dateString.split('.');

  return [year, month, day].join('-');
}

export function transformDashToDots(dateString: string) {
  const [year, month, day] = dateString.split('-');

  return [day, month, year].join('.');
}

export function formatDateString(
  dateString?: string | number | null,
  format = 'DD.MM.YYYY',
) {
  if (!dateString) {
    return '';
  }

  const str = String(dateString);

  const dateTimeStamp = /^\d{10,13}$/.test(str) ? parseInt(str, 10) : 0;

  const date = dateTimeStamp ? dayjs.unix(dateTimeStamp) : dayjs(dateString);

  return date.isValid() ? date.format(format) : '';
}
