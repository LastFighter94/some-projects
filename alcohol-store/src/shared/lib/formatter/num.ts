export function formatDecimal(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
  }).format(value);
}

export function getNum(value?: string | number | null): number {
  const numStr = clearNumLine(value);

  if (numStr) {
    try {
      const num = Number(numStr);

      return !Number.isNaN(num) && Number.isFinite(num) ? num : 0;
    } catch {
      return 0;
    }
  } else {
    return 0;
  }
}

function clearNumLine(val?: string | number | null): string | number {
  let result: string | number = '0';

  if (val) {
    if (typeof val === 'string') {
      const rest = getAllRest(val);
      let formatted = val.replace(/[^\d.]/g, '');

      if (formatted.length && val[0] === '-') {
        formatted = val[0] + formatted;
      }
      if (rest) {
        formatted += rest;
      }
      if (formatted.length && (formatted.match(/\./g) || []).length > 1) {
        const arr = formatted.split('.');

        formatted = `${arr[0]}.${arr.slice(1).join('')}`;
      }

      result = !formatted ? '0' : formatted;
    } else {
      result = val;
    }
  }

  return result;
}

function getAllRest(val: string): string {
  let result = '';

  if (val.includes('e+')) {
    result = getRest(val, 'e+').replace(/\D/g, '');
  } else if (val.includes('e-')) {
    result = getRest(val, 'e-').replace(/\D/g, '');
  }

  return result;
}

function getRest(val: string, template: string): string {
  let rest = '';

  if (val.includes(template)) {
    const arr = val.split(template);

    rest = template + arr[arr.length - 1];
  }

  return rest;
}
